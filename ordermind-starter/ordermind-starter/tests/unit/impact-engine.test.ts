import { describe, expect, it } from "vitest";
import { calculateOrderImpacts } from "@/features/impact/impact-engine";
import type { ImpactOrderInput } from "@/features/impact/impact-types";

const orders: ImpactOrderInput[] = [
  { orderId: "1", orderNumber: "ORD-1", customerName: "Northstar", supplierBatchId: "B-1", materialAvailableDate: "2026-12-10", plannedProductionStartDate: "2026-12-10", productionDurationDays: 3, promisedDeliveryDate: "2026-12-14" },
  { orderId: "2", orderNumber: "ORD-2", customerName: "Urban Loom", supplierBatchId: "B-2", materialAvailableDate: "2026-12-10", plannedProductionStartDate: "2026-12-10", productionDurationDays: 3, promisedDeliveryDate: "2026-12-14" },
];

describe("calculateOrderImpacts", () => {
  it("propagates a batch delay only to orders linked to that batch", () => {
    const result = calculateOrderImpacts(orders, { batchId: "B-1", delayDays: 6, reason: "Supplier delay" });
    expect(result[0]).toMatchObject({ affected: true, revisedMaterialAvailableDate: "2026-12-16", projectedCompletionDate: "2026-12-19", lateByDays: 5, status: "at_risk" });
    expect(result[1]).toMatchObject({ affected: false, projectedCompletionDate: "2026-12-13", lateByDays: 0, status: "on_track" });
  });

  it("does not add negative delay days", () => {
    expect(() => calculateOrderImpacts(orders, { batchId: "B-1", delayDays: -1, reason: "Invalid" })).toThrow();
  });
});

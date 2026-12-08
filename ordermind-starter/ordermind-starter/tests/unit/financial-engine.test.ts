import { describe, expect, it } from "vitest";
import { calculateOrderFinancials, calculatePeakFundingNeed } from "@/features/finance/financial-engine";

describe("calculateOrderFinancials", () => {
  it("calculates revenue, costs, profit and margin using decimal arithmetic", () => {
    expect(calculateOrderFinancials({
      quantity: 100,
      unitSellingPrice: "250.00",
      materialCost: "12000.10",
      labourCost: "4000.20",
      overheadCost: "2000.30",
      additionalProcurementCost: "500.40",
    })).toEqual({ revenue: "25000.00", totalCost: "18501.00", profit: "6499.00", marginPercent: "26.00" });
  });

  it("rejects a negative quantity", () => {
    expect(() => calculateOrderFinancials({ quantity: -1, unitSellingPrice: "10", materialCost: "0", labourCost: "0", overheadCost: "0" })).toThrow();
  });
});

describe("calculatePeakFundingNeed", () => {
  it("finds the maximum cumulative cash deficit by date", () => {
    expect(calculatePeakFundingNeed([
      { date: "2026-12-01", direction: "outflow", amount: "100" },
      { date: "2026-12-03", direction: "inflow", amount: "40" },
      { date: "2026-12-04", direction: "outflow", amount: "20" },
    ])).toBe("80.00");
  });
});

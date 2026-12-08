import type { DisruptionInput, ImpactOrderInput, OrderImpact } from "@/features/impact/impact-types";

const DAY_MS = 24 * 60 * 60 * 1000;

function parseDate(value: string): Date {
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new Error(`Invalid calendar date: ${value}`);
  }
  return date;
}

function addCalendarDays(value: string, days: number): string {
  const date = parseDate(value);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function laterDate(first: string, second: string): string {
  return parseDate(first).getTime() >= parseDate(second).getTime() ? first : second;
}

function calendarDaysBetween(start: string, end: string): number {
  return Math.round((parseDate(end).getTime() - parseDate(start).getTime()) / DAY_MS);
}

/**
 * Simplified single-batch impact calculation.
 * This is a baseline rule engine, not a complete factory scheduler.
 */
export function calculateOrderImpacts(
  orders: ImpactOrderInput[],
  disruption: DisruptionInput,
): OrderImpact[] {
  if (!Number.isInteger(disruption.delayDays) || disruption.delayDays < 0) {
    throw new Error("delayDays must be a non-negative integer");
  }

  return orders.map((order) => {
    const affected = order.supplierBatchId === disruption.batchId;
    const revisedMaterialAvailableDate = affected
      ? addCalendarDays(order.materialAvailableDate, disruption.delayDays)
      : order.materialAvailableDate;
    const projectedProductionStartDate = laterDate(
      order.plannedProductionStartDate,
      revisedMaterialAvailableDate,
    );
    const projectedCompletionDate = addCalendarDays(
      projectedProductionStartDate,
      order.productionDurationDays,
    );
    const lateByDays = Math.max(0, calendarDaysBetween(order.promisedDeliveryDate, projectedCompletionDate));

    return {
      orderId: order.orderId,
      orderNumber: order.orderNumber,
      customerName: order.customerName,
      affected,
      reason: affected ? disruption.reason : null,
      revisedMaterialAvailableDate,
      projectedProductionStartDate,
      projectedCompletionDate,
      promisedDeliveryDate: order.promisedDeliveryDate,
      lateByDays,
      status: lateByDays > 0 ? "at_risk" : "on_track",
    };
  });
}

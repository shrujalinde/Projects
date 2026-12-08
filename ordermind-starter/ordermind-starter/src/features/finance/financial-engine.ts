import Decimal from "decimal.js";
import type { CashFlowItem, OrderCostInput, OrderFinancials } from "@/features/finance/finance-types";

function money(value: string | number): Decimal {
  const parsed = new Decimal(value);
  if (!parsed.isFinite()) throw new Error("Financial values must be finite numbers");
  return parsed;
}

export function calculateOrderFinancials(input: OrderCostInput): OrderFinancials {
  if (!Number.isInteger(input.quantity) || input.quantity < 0) {
    throw new Error("quantity must be a non-negative integer");
  }
  const unitSellingPrice = money(input.unitSellingPrice);
  const materialCost = money(input.materialCost);
  const labourCost = money(input.labourCost);
  const overheadCost = money(input.overheadCost);
  const additionalProcurementCost = money(input.additionalProcurementCost ?? "0");
  if ([unitSellingPrice, materialCost, labourCost, overheadCost, additionalProcurementCost].some((value) => value.isNegative())) {
    throw new Error("Selling price and cost values must be non-negative");
  }
  const revenue = unitSellingPrice.mul(input.quantity);
  const totalCost = materialCost.plus(labourCost).plus(overheadCost).plus(additionalProcurementCost);
  const profit = revenue.minus(totalCost);
  const margin = revenue.isZero() ? new Decimal(0) : profit.div(revenue).mul(100);

  return {
    revenue: revenue.toDecimalPlaces(2).toFixed(2),
    totalCost: totalCost.toDecimalPlaces(2).toFixed(2),
    profit: profit.toDecimalPlaces(2).toFixed(2),
    marginPercent: margin.toDecimalPlaces(2).toFixed(2),
  };
}

/** Returns the greatest cumulative cash shortfall across dated flows. */
export function calculatePeakFundingNeed(items: CashFlowItem[], openingCash = "0"): string {
  const byDate = new Map<string, Decimal>();
  for (const item of items) {
    const amount = money(item.amount);
    if (amount.isNegative()) throw new Error("Cash-flow amount must be non-negative; use direction to indicate outflow");
    const signed = item.direction === "inflow" ? amount : amount.negated();
    byDate.set(item.date, (byDate.get(item.date) ?? new Decimal(0)).plus(signed));
  }
  let balance = money(openingCash);
  let lowestBalance = balance;

  // Net same-day movements before updating the balance; array ordering must not change the result.
  for (const [, netMovement] of [...byDate.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    balance = balance.plus(netMovement);
    if (balance.lessThan(lowestBalance)) lowestBalance = balance;
  }

  return Decimal.max(0, lowestBalance.negated()).toDecimalPlaces(2).toFixed(2);
}

export type OrderCostInput = {
  quantity: number;
  unitSellingPrice: string;
  materialCost: string;
  labourCost: string;
  overheadCost: string;
  additionalProcurementCost?: string;
};

export type OrderFinancials = {
  revenue: string;
  totalCost: string;
  profit: string;
  marginPercent: string;
};

export type CashFlowItem = {
  date: string;
  direction: "inflow" | "outflow";
  amount: string;
};

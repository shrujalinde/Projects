export type ImpactOrderInput = {
  orderId: string;
  orderNumber: string;
  customerName: string;
  supplierBatchId: string;
  materialAvailableDate: string;
  plannedProductionStartDate: string;
  productionDurationDays: number;
  promisedDeliveryDate: string;
};

export type DisruptionInput = {
  batchId: string;
  delayDays: number;
  reason: string;
};

export type OrderImpact = {
  orderId: string;
  orderNumber: string;
  customerName: string;
  affected: boolean;
  reason: string | null;
  revisedMaterialAvailableDate: string;
  projectedProductionStartDate: string;
  projectedCompletionDate: string;
  promisedDeliveryDate: string;
  lateByDays: number;
  status: "on_track" | "at_risk";
};

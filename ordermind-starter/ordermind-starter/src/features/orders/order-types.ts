export type OrderStatus = "draft" | "confirmed" | "in_production" | "at_risk" | "completed" | "cancelled";

export type CustomerOrder = {
  id: string;
  organizationId: string;
  customerId: string;
  orderNumber: string;
  productName: string;
  quantity: number;
  unitSellingPrice: string;
  currency: string;
  promisedDeliveryDate: string;
  status: OrderStatus;
};

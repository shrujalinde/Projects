import { z } from "zod";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD dates");

export const impactRequestSchema = z.object({
  disruption: z.object({
    batchId: z.string().min(1),
    delayDays: z.number().int().min(0).max(365),
    reason: z.string().min(1).max(500),
  }),
  orders: z.array(z.object({
    orderId: z.string().min(1),
    orderNumber: z.string().min(1),
    customerName: z.string().min(1),
    supplierBatchId: z.string().min(1),
    materialAvailableDate: isoDate,
    plannedProductionStartDate: isoDate,
    productionDurationDays: z.number().int().min(0).max(365),
    promisedDeliveryDate: isoDate,
  })).min(1).max(500),
});

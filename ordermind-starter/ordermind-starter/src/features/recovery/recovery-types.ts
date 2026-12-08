export type RecoveryOption = "alternative_supplier" | "partial_procurement" | "renegotiate_delivery";

export type RecoveryScenarioInput = {
  option: RecoveryOption;
  additionalCost: string;
  revisedDeliveryDate: string;
  ordersProtected: number;
  assumptions: string[];
};

// Deliberately no automatic ranking weights here. Agree and document priorities with a manufacturer before scoring scenarios.

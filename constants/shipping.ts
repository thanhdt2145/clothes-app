export const SHIPPING_FEE = { standard: 30000, express: 50000 };
export type ShippingMethod = keyof typeof SHIPPING_FEE;
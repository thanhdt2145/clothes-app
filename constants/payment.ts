// constants/payment.ts
export const PAYMENT_METHODS = ["cod", "bank", "momo", "vnpay"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

// Thêm "momo", "vnpay" vào đây khi làm xong
export const ENABLED_PAYMENT_METHODS: PaymentMethod[] = ["cod", "momo"];

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  cod: "Thanh toán khi nhận hàng (COD)",
  bank: "Chuyển khoản ngân hàng",
  momo: "Ví MoMo",
  vnpay: "VNPay",
};
// stores/checkout.ts
import { FAKE_ADDRESS, type Address} from "@/constants/fakeAddresses";
import { create } from "zustand";

type CheckoutState = {
  address: Address | null;
  shippingMethod: "standard" | "express";
  paymentMethod: "cod" | "bank" | "momo" | "vnpay";
  setAddress: (a: CheckoutState["address"]) => void;
  setShippingMethod: (m: CheckoutState["shippingMethod"]) => void;
  setPaymentMethod: (m: CheckoutState["paymentMethod"]) => void;
  orderCompleted: boolean;
  setOrderCompleted: (value: boolean) => void;
};

export const useCheckoutStore = create<CheckoutState>((set) => ({
  address: FAKE_ADDRESS,
  shippingMethod: "standard",
  paymentMethod: "cod",
  orderCompleted: false,

  setAddress: (address) => set({ address }),
  setShippingMethod: (shippingMethod) => set({ shippingMethod }),
  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
  setOrderCompleted: (value) => set({ orderCompleted: value }),

}));
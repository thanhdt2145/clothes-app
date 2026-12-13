import { create } from "zustand";

export type OrderSummary = {
  id: string;
  code: string;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
};

type OrderState = {
  order: OrderSummary | null;
  setOrder: (order: OrderSummary) => void;
  clearOrder: () => void;
};

export const useOrderStore = create<OrderState>((set) => ({
  order: null,
  setOrder: (order) => set({ order }),
  clearOrder: () => set({ order: null }),
}));
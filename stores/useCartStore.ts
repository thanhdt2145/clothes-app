
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  variantId: string;
  productId: string;
  sku: string;
  name: string;
  slug: string;
  image?: string;
  color: string | null;
  size: string | null;
  quantity: number;
  stock: number;
  price: number;
}

export type AddCartPayload = Omit<CartItem, "quantity">;

interface CartState {
  items: CartItem[];

  addItem: (item: AddCartPayload, quantity?: number) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  increase: (variantId: string) => void;
  decrease: (variantId: string) => void;
  clearCart: () => void;
}

const clamp = (quantity: number, stock: number) =>
  Math.max(0, Math.min(quantity, stock));

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      
      // Thêm sản phẩm vào giỏ hàng
      addItem: (item, quantity = 1) =>
        set((state) => {
          if (quantity <= 0 || item.stock <= 0) {
            return state;
          }

          const existing = state.items.find(
            (i) => i.variantId === item.variantId
          );

          if (existing) {
            return {
              items: state.items.map((i) =>
                i.variantId === item.variantId
                  ? {
                      ...i,
                      ...item,
                      quantity: clamp(
                        i.quantity + quantity,
                        item.stock
                      ),
                    }
                  : i
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                ...item,
                quantity: clamp(quantity, item.stock),
              },
            ],
          };
        }),

      // Xóa sản phẩm
      removeItem: (variantId) =>
        set((state) => ({
          items: state.items.filter(
            (i) => i.variantId !== variantId
          ),
        })),

      // Cập nhật số lượng
      updateQuantity: (variantId, quantity) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              i.variantId === variantId
                ? {
                    ...i,
                    quantity: clamp(quantity, i.stock),
                  }
                : i
            )
            .filter((i) => i.quantity > 0),
        })),

      // Tăng số lượng
      increase: (variantId) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.variantId === variantId
              ? {
                  ...i,
                  quantity: clamp(i.quantity + 1, i.stock),
                }
              : i
          ),
        })),

      // Giảm số lượng
      decrease: (variantId) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              i.variantId === variantId
                ? {
                    ...i,
                    quantity: clamp(i.quantity - 1, i.stock),
                  }
                : i
            )
            .filter((i) => i.quantity > 0),
        })),

      // Xóa toàn bộ giỏ hàng
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "cart-store",
      partialize: (state) => ({
        items: state.items,
      }),
    }
  )
);

// Tổng số lượng sản phẩm
export const selectTotalItems = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

// Tổng tiền
export const selectTotalPrice = (state: CartState) =>
  state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

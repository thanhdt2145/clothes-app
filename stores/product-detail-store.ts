import { create } from "zustand";
import type { Product, Variant } from "@/types/product";

interface ProductDetailState {
  product: Product | null;
  variants: Variant[];
  defaultVariant: Variant | null; // variant có isDefault (không có thì lấy cái đầu tiên)
  selectedColor: string | null; // null = chưa chọn
  selectedSize: string | null; // null = chưa chọn
  quantity: number;
  selectedImageIndex: number;

  setProductDetail: (product: Product, variants: Variant[]) => void;
  selectColor: (color: string) => void;
  selectSize: (size: string) => void;
  setQuantity: (quantity: number) => void;
  setImageIndex: (index: number) => void;
}

export const useProductDetailStore = create<ProductDetailState>()((set) => ({
  product: null,
  variants: [],
  defaultVariant: null,
  selectedColor: null,
  selectedSize: null,
  quantity: 1,
  selectedImageIndex: 0,

  // Vào trang: lấy variant mặc định để hiện giá/SKU/ảnh, chưa chọn size và màu
  setProductDetail: (product, variants) =>
    set({
      product,
      variants,
      defaultVariant: variants.find((v) => v.isDefault) ?? variants[0] ?? null,
      selectedColor: null,
      selectedSize: null,
      quantity: 1,
      selectedImageIndex: 0,
    }),

  // Bấm lại cái đang chọn thì bỏ chọn
  selectColor: (color) =>
    set((s) => ({ selectedColor: s.selectedColor === color ? null : color })),

  selectSize: (size) =>
    set((s) => ({ selectedSize: s.selectedSize === size ? null : size })),

  setQuantity: (quantity) => set({ quantity: Math.max(1, quantity) }),

  setImageIndex: (index) => set({ selectedImageIndex: index }),
}));

// Variant khớp đúng size + màu đã chọn. Chưa chọn đủ thì null.
// (sản phẩm không có size/màu thì variant.size/color cũng null nên vẫn khớp)
export const selectSelectedVariant = (s: ProductDetailState): Variant | null =>
  s.variants.find(
    (v) => v.color === s.selectedColor && v.size === s.selectedSize
  ) ?? null;
import { useMemo } from "react";
import { useProductDetailStore } from "@/stores/product-detail-store";

export type ProductImage = { src: string; color: string | null };

// Ảnh của tất cả các màu, không phụ thuộc việc chọn size/màu.
// Ảnh của màu mặc định (isDefault) đứng đầu -> ảnh lớn mặc định chính là ảnh của variant mặc định.
export function useProductImages(): ProductImage[] {
  const product = useProductDetailStore((s) => s.product);
  const defaultColor = useProductDetailStore((s) => s.defaultVariant?.color ?? null);

  return useMemo(() => {
    if (!product) return [];

    const groups = [...product.colorImage].sort(
      (a, b) => Number(b.color === defaultColor) - Number(a.color === defaultColor)
    );

    const seen = new Set<string>();
    const list: ProductImage[] = [];
    for (const group of groups) {
      for (const src of group.images ?? []) {
        if (!seen.has(src)) {
          seen.add(src);
          list.push({ src, color: group.color });
        }
      }
    }

    if (list.length === 0 && product.thumbnail) {
      list.push({ src: product.thumbnail, color: null });
    }
    return list;
  }, [product, defaultColor]);
}
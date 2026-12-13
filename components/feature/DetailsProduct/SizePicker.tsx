"use client";

import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";
import { useProductDetailStore } from "@/stores/product-detail-store";

const SizePicker = () => {
  const { variants, selectedColor, selectedSize, selectSize } =
    useProductDetailStore(
      useShallow((s) => ({
        variants: s.variants,
        selectedColor: s.selectedColor,
        selectedSize: s.selectedSize,
        selectSize: s.selectSize,
      }))
    );

  // danh sách size duy nhất (4 variant = 2 size x 2 màu thì chỉ ra 2 nút)
  const sizes = useMemo(
    () =>
      Array.from(
        new Set(variants.map((v) => v.size).filter((s): s is string => !!s))
      ),
    [variants]
  );

  // size còn hàng (nếu đã chọn màu thì chỉ tính trong màu đó)
  const available = useMemo(
    () =>
      new Set(
        variants
          .filter((v) => v.stock > 0 && (!selectedColor || v.color === selectedColor))
          .map((v) => v.size)
      ),
    [variants, selectedColor]
  );

  if (sizes.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1">
        <div className="text-base font-semibold">Kích thước:</div>
        <div className="text-lg font-bold">{selectedSize ?? "Chưa chọn"}</div>
      </div>
      <div className="flex flex-wrap gap-2 lg:gap-4">
        {sizes.map((size) => {
          const isSelected = size === selectedSize;
          const isAvailable = available.has(size);

          return (
            <button
              key={size}
              type="button"
              disabled={!isAvailable}
              aria-pressed={isSelected}
              onClick={() => selectSize(size)}
              className={[
                "uppercase font-medium text-base border rounded-lg size-12 flex items-center justify-center transition-colors",
                isSelected
                  ? "border-black bg-black text-white"
                  : "border-gray-200 hover:border-black",
                !isAvailable && "opacity-40 line-through cursor-not-allowed",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SizePicker;
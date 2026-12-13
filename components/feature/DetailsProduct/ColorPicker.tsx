"use client";

import { useMemo } from "react";
import { Check } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { useProductDetailStore } from "@/stores/product-detail-store";
import { useProductImages } from "@/hooks/useProductImage";


// DB chỉ lưu tên màu, nên cần bảng quy đổi sang mã hex để vẽ ô tròn.
// Thêm màu mới vào đây (tên viết đúng như trong DB).
const COLOR_HEX: Record<string, string> = {
  "trắng": "#ffffff",
  "đen": "#111111",
  "xanh đậm": "#1e3a8a",
  "xanh dương": "#3b82f6",
  "xanh lá": "#22c55e",
  "hồng": "#f9a8d4",
  "kem": "#f5ecd7",
  "be": "#e7d9c4",
  "đỏ": "#dc2626",
  "đỏ đô": "#7f1d1d",
  "vàng": "#facc15",
  "cam": "#f97316",
  "tím": "#8b5cf6",
  "nâu": "#78350f",
  "xám": "#9ca3af",
};

const getHex = (color: string) => COLOR_HEX[color.trim().toLowerCase()] ?? "#d1d5db";

// màu sáng thì dấu check phải đậm để nhìn thấy
const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 186;
};

const ColorPicker = () => {
  const { variants, selectedColor, selectedSize, selectColor, setImageIndex } =
    useProductDetailStore(
      useShallow((s) => ({
        variants: s.variants,
        selectedColor: s.selectedColor,
        selectedSize: s.selectedSize,
        selectColor: s.selectColor,
        setImageIndex: s.setImageIndex,
      }))
    );
  const images = useProductImages();

  const handleSelect = (color: string) => {
    const isDeselect = color === selectedColor;
    selectColor(color);
    // Chọn màu thì ảnh lớn nhảy tới ảnh đầu tiên của màu đó (danh sách ảnh bên trái không đổi).
    // Muốn bỏ hành vi này thì xoá 4 dòng dưới.
    if (!isDeselect) {
      const idx = images.findIndex((img) => img.color === color);
      if (idx >= 0) setImageIndex(idx);
    }
  };

  // danh sách màu duy nhất
  const colors = useMemo(
    () =>
      Array.from(
        new Set(variants.map((v) => v.color).filter((c): c is string => !!c))
      ),
    [variants]
  );

  // màu còn hàng (nếu đã chọn size thì chỉ tính trong size đó)
  const inStock = useMemo(
    () =>
      new Set(
        variants
          .filter((v) => v.stock > 0 && (!selectedSize || v.size === selectedSize))
          .map((v) => v.color)
      ),
    [variants, selectedSize]
  );

  if (colors.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-1">
        <div className="text-base font-semibold">Màu sắc:</div>
        <div className="text-lg font-bold">{selectedColor ?? "Chưa chọn"}</div>
      </div>
      <div className="flex flex-wrap gap-4">
        {colors.map((color) => {
          const hex = getHex(color);
          const isSelected = color === selectedColor;
          const isAvailable = inStock.has(color);

          return (
            <button
              key={color}
              type="button"
              title={color}
              disabled={!isAvailable}
              aria-pressed={isSelected}
              aria-label={color}
              onClick={() => handleSelect(color)}
              style={{ backgroundColor: hex }}
              className={[
                "rounded-full size-8 flex items-center justify-center border border-gray-300 transition",
                isSelected && "ring-2 ring-offset-1 ring-black",
                !isAvailable && "opacity-40 cursor-not-allowed",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {isSelected && (
                <Check
                  className={`size-4 ${isLight(hex) ? "text-black" : "text-white"}`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ColorPicker;
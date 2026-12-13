
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/useCartStore";
import {
  selectSelectedVariant,
  useProductDetailStore,
} from "@/stores/product-detail-store";

const ProductAction = () => {
  const router = useRouter();

const product = useProductDetailStore((s) => s.product);
const variant = useProductDetailStore(selectSelectedVariant);
const selectedColor = useProductDetailStore((s) => s.selectedColor);
const selectedSize = useProductDetailStore((s) => s.selectedSize);
const quantity = useProductDetailStore((s) => s.quantity);
const addItem = useCartStore((s) => s.addItem);

const addToCart = () => {
  if (!product) return false;

  const missing = [
    product.hasSize && !selectedSize && "kích thước",
    product.hasColor && !selectedColor && "màu sắc",
  ].filter(Boolean);

  if (missing.length) {
    toast.error(`Vui lòng chọn ${missing.join(" và ")}`);
    return false;
  }

  if (!variant) {
    toast.error("Không tìm thấy phiên bản sản phẩm");
    return false;
  }

  if (variant.stock <= 0) {
    toast.error("Phiên bản này đã hết hàng");
    return false;
  }

  if (quantity > variant.stock) {
    toast.error(`Chỉ còn ${variant.stock} sản phẩm`);
    return false;
  }

  addItem(
    {
      variantId: variant._id,
      productId: product._id,
      sku: variant.sku,
      name: product.name,
      slug: product.slug,
      image:
        product.colorImage.find((c) => c.color === variant.color)?.images?.[0] ??
        product.thumbnail,
      size: variant.size,
      color: variant.color,
      price: variant.price,
      stock: variant.stock,
    },
    quantity
  );

  return true;
};

const handleAddCart = () => {
  if (addToCart()) toast.success("Đã thêm vào giỏ hàng");
};

const handleBuyNow = () => {
  if (addToCart()) router.push("/cart");
};
  return (
    <div className="flex flex-col items-center gap-2 lg:flex-row">
      <Button
        type="button"
        onClick={handleAddCart}
        className="order-0 h-12 w-full rounded-full px-4 font-semibold text-white lg:w-auto"
      >
        <ShoppingBag className="size-5" />
        Thêm vào giỏ
      </Button>

      <Button
        type="button"
        onClick={handleBuyNow}
        className="h-12 w-full max-w-full rounded-full px-4 font-semibold text-white lg:flex-1"
      >
        Mua ngay
      </Button>

      <Button
        type="button"
        variant="outline"
        aria-label="Thêm vào yêu thích"
        className="hidden size-12 rounded-full bg-black text-white hover:bg-gray-800 lg:flex"
      >
        <Heart className="size-5" />
      </Button>
    </div>
  );
};

export default ProductAction;

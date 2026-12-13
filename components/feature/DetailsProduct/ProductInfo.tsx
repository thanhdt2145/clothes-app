"use client";

import ProductHeader from "./ProductHeader";
import ProductPrice from "./ProductPrice";
import SizePicker from "./SizePicker";
import ColorPicker from "./ColorPicker";
import QuantityPicker from "./QuantityPicker";
import ProductAction from "./ProductAction";
import { Separator } from "@/components/ui/separator";
import {
  selectSelectedVariant,
  useProductDetailStore,
} from "@/stores/product-detail-store";

const ProductInfo = () => {
  const product = useProductDetailStore((s) => s.product);
  // Chọn đủ -> variant đã chọn; chưa chọn đủ -> variant mặc định (isDefault)
  const variant = useProductDetailStore(
    (s) => selectSelectedVariant(s) ?? s.defaultVariant
  );

  if (!product) return null;

  return (
    <div className="grid gap-4">
      <ProductHeader name={product.name} sku={variant?.sku} />
      <ProductPrice price={variant?.price} />
      <Separator className="lg:mt-4" />
      {product.hasSize && <SizePicker />}
      {product.hasColor && <ColorPicker />}
      <QuantityPicker />
      <ProductAction />
    </div>
  );
};

export default ProductInfo;
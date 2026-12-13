"use client";

import { useEffect } from "react";
import { useProductDetailStore } from "@/stores/product-detail-store";
import ProductImageGallery from "./ProductImageGallery";
import ProductInfo from "./ProductInfo";
import { Product, Variant, } from "@/types/product";

interface ProductDetailsProps {
  product: Product;
  variants?: Variant[];
}

const ProductDetails = ({ product, variants }: ProductDetailsProps) => {
  const setProductDetail = useProductDetailStore(
    (state) => state.setProductDetail
  );

  useEffect(() => {
     if (!product) return;
     
    setProductDetail(product, variants?? []);
  }, [product, variants, setProductDetail]);

  if (!product) return null;

  return (
    <div className="flex flex-col lg:flex-row gap-4 md:gap-10">
      <div className="flex-1">
        <ProductImageGallery />
      </div>

      <div className="flex-1">
        <ProductInfo />
      </div>
    </div>
  );
};

export default ProductDetails;
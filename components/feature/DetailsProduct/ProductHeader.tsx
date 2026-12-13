import Chip from '@/components/Chip'
import { useProductDetailStore } from '@/stores/product-detail-store'
import { Product } from '@/types/product'
import { Dot, Star } from 'lucide-react'
import React from 'react'
import { useShallow } from "zustand/react/shallow";



interface ProductHeaderProps {
  name?: string | null;
  sku?: string | null;
}

const ProductHeader = ({ name, sku }: ProductHeaderProps) => {
  return (
    <div className="grid gap-2">
      <div className="flex items-center gap-6">
        <Chip label="Mới về" className="bg-warning shrink-0 p-0.5 block leading-none" />
        <div className="text-sm flex gap-2 items-center">
          5.0 <Star className="size-5 text-yellow-500" />
        </div>
        <div className="text-sm">Đã bán 505 sản phẩm</div>
      </div>

      <div className="grid gap-1">
        <span className="font-bold text-xl">{name ?? "Chưa có tên"}</span>
        <div className="flex items-center gap-1">
          <div className="text-sm">Mã: {sku ?? "N/A"}</div>
          <Dot className="size-4" />
          <div className="text-sm text-green-400">Còn hàng</div>
        </div>
      </div>
    </div>
  );
};

export default ProductHeader;
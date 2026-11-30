import Chip from '@/components/Chip'
import { Dot, Star } from 'lucide-react'
import React from 'react'

const ProductHeader = () => {
  return (
    <div className="grid gap-2">
      <div className="flex items-center gap-6">
        <Chip label='Mới về ' className="bg-warning shrink-0 p-0.5 block leading-none"/>
        <div className="text-sm flex gap-2 items-center">
          5.0 <Star className="size-5 text-yellow-500" fill=''/>
        </div>
        <div className="text-sm ">Đã bán 505 sản phẩm</div>
      </div>
      <div className="grid gap-1">
        <span className="font-bold text-xl">Áo khoát sơ mi nam 678910JQK Áo khoát sơ mi nam 678910JQK</span>
        <div className="flex items-center gap-1">
        <div className="text-sm">Mã: JKSQ</div>
        <Dot className="size-4"/>
        <div className="text-sm text-green-400">Còn hàng</div>
      </div>
      </div>
    </div>
  )
}

export default ProductHeader
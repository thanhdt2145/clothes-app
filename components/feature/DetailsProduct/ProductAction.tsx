import { Button } from '@/components/ui/button'
import { Heart, ShoppingBag } from 'lucide-react'
import React from 'react'

const ProductAction = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-2">
        <Button className="w-full lg:w-auto rounded-full h-12 font-semibold text-white px-4 order-0">
            <ShoppingBag className="size-5"/>
            Thêm vào giỏ
        </Button>
        <Button className="w-full lg:flex-1 max-w-full rounded-full h-12 font-semibold text-white px-4">
            Mua ngay 
        </Button>
        <Button className="hidden lg:block w-full h-12 lg:w-auto rounded-full lg:size-12 bg-black font-semibold text-white order-2">
            <Heart className="size-5"/>
        </Button>
    </div>
  )
}

export default ProductAction
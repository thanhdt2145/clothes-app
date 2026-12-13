import { useHoverStore } from '@/stores/hover';
import { X } from 'lucide-react';
import React from 'react'

const CartMobile = () => {
    const open = useHoverStore((s) => s.hoveredId === "cart-mobile");
     const close = useHoverStore((s) => s.closeHoverId)

     if (!open) {
        return null
     }
  return (
    <div className="fixed inset-0 z-30 bg-black/50">
  <div className="absolute left-0 top-0 h-screen w-[75%] bg-white">
    <div className="flex justify-between items-center">
        <div className="">Menu</div>
        <X className="" onClick={close} />
    </div>
  </div>


    </div>
  )
}

export default CartMobile
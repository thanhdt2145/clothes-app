'use client'
import { selectTotalItems, selectTotalPrice, useCartStore } from '@/stores/useCartStore'
import React from 'react'
import CartItem from './CartItemCard'
import { useProductsStore } from '@/stores/useProductsStore'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import Link from 'next/link'
import { useHoverStore } from '@/stores/hover'
import { X } from 'lucide-react'

const MainCart = () => {
    const open = useHoverStore((s) => s.hoveredId === "cart");
    const close = useHoverStore((s) => s.closeHoverId)


    const items = useCartStore((s) => s.items)
    const total = useCartStore(selectTotalPrice);
    const totalItem = useCartStore(selectTotalItems)
    const products = useProductsStore((s) => s.products)
    const cartItems = items.map((item) => {
        const product = products.find((p) => p._id === item.productId);

        return { ...items, name: product?.name, image: product?.thumbnail }
    })
    if (!open) return null;
    return (
        <div className='max-w-100 w-full border border-gray-200 bg-gray-50 absolute z-10 top-18 right-16 py-2 rounded-2xl hidden lg:block transition-all duration-500 translate-x-0 '>
            <div className="flex justify-between items-center px-2">
                <div className="px-2 font-semibold text-lg mb-2">Giỏ hàng {" "}({totalItem})</div>
                <X className="size-5" onClick={close} />
            </div>
            <div className="max-h-100 min-h-70 overflow-y-auto">
                <div className="flex flex-col gap-1 px-2">
                    {items.map((item) => (
                        <CartItem key={item.variantId} item={item} />
                    ))}
                </div>
            </div>
            <div className="flex flex-col px-2 mt-3">
                <div className="flex justify-between">
                    <div className="text-base">Tạm tính:</div>
                    <div className="font-semibold text-lg">{total}</div>
                </div>
                <Separator className="mb-2" />
                <Link href={'/checkout'}><Button className="h-12 w-full">Thanh Toán</Button></Link>
            </div>
        </div>
    )
}

export default MainCart
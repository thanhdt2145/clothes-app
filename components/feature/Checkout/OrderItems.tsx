
import { CartItem } from '@/types/product'
import Image from 'next/image'
import React from 'react'

import CartItemCard from '../Cart/CartItemCard';


interface OrderItemsProps {
    items: CartItem[];
    totalItem: number | string
}

const OrderItems = ({ items, totalItem }: OrderItemsProps) => {
    return (
        <div className="grid gap-2">
            <div className="font-bold text-lg">Đơn hàng{" "} ({totalItem})</div>
            <div className="flex flex-col">
                {items.map((item) => (
                    <CartItemCard key={item.variantId} item={item} />
                ))}
            </div>
        </div>
    )
}

export default OrderItems

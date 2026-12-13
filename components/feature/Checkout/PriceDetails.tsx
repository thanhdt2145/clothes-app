import { Separator } from '@/components/ui/separator'
import { formatPrice } from '@/untils/formatPrice';
import React from 'react'

interface PriceDetailsProps {
    subtotal: number;
    discount: number;
    totalPrice: number;
    shipping_fee: number;
}
const PriceDetails = ({subtotal, discount, totalPrice, shipping_fee}: PriceDetailsProps) => {
    return (
        <div className="grid gap-3">
            <div className="grid">
                <div className="flex justify-between items-center">
                    <div className="text-muted-foreground">Tạm tính</div>
                    <div className="font-bold">{formatPrice(subtotal)}</div>
                </div>

                <div className="flex justify-between items-center">
                    <div className="text-muted-foreground">Phí vận chuyển</div>
                    <div className="font-bold">{formatPrice(shipping_fee)}</div>
                </div>

                <div className="flex justify-between items-center">
                    <div className="text-muted-foreground">Giảm giá</div>
                    <div className="font-bold text-green-700">{discount}</div>
                </div>
            </div>
            <Separator className="bg-gray-200" />
            <div className="flex justify-between items-center">
                <div className="text-lg font-bold">Tổng cộng</div>
                <div className="text-lg font-bold">{formatPrice(totalPrice)}</div>
            </div>
        </div>
    )
}

export default PriceDetails
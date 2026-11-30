import { Separator } from '@/components/ui/separator'
import React from 'react'

const PriceDetails = () => {
    return (
        <div className="grid gap-3">
            <div className="grid">
                <div className="flex justify-between items-center">
                    <div className="text-muted-foreground">Tạm tính</div>
                    <div className="font-bold">900.000</div>
                </div>

                <div className="flex justify-between items-center">
                    <div className="text-muted-foreground">Phí vận chuyển</div>
                    <div className="font-bold">30.000</div>
                </div>

                <div className="flex justify-between items-center">
                    <div className="text-muted-foreground">Giảm giá</div>
                    <div className="font-bold text-green-700">0</div>
                </div>
            </div>
            <Separator className="bg-gray-200" />
            <div className="flex justify-between items-center">
                <div className="text-lg font-bold">Tổng cộng</div>
                <div className="text-lg font-bold">930.000</div>
            </div>
        </div>
    )
}

export default PriceDetails
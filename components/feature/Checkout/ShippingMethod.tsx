import Chip from '@/components/Chip'
import { Package, Truck } from 'lucide-react'
import React from 'react'

const ShippingMethod = () => {
    const selected = true
    return (
        <div className="bg-white rounded-lg p-6 grid gap-4 shrink-0">
             <div className="flex items-center gap-2">
                <Chip label='2' className="text-sm font-semibold bg-black rounded-full! leading-0 size-8 p-0! flex justify-center items-center" />
                <div className="text-lg font-semibold">Vận chuyển</div>
            </div>
            <div className="flex flex-col items-stretch lg:flex-row lg:items-center gap-2">
                <div className={`h-15 flex flex-1 w-full items-center gap-2 border-2 ${selected ? 'border-brand' : 'border-gray-200'} bg-brand-soft px-3 py-2 rounded-2xl`}>
                    <Truck />
                    <div className="flex items-center justify-between w-full">
                        <div className="grid">
                            <div className="font-medium text-base leading-5">Giao nhanh</div>
                            <div className="text-sm">Nhận nhanh trong 2H</div>
                        </div>
                        <div className="font-medium">30.000đ</div>
                    </div>
                </div>
                <div className="h-15 flex flex-1 w-full items-center gap-2 border-2 border-gray-200 bg-white px-3 py-2 rounded-2xl">
                    <Package />
                    <div className="flex items-center justify-between w-full">
                        <div className="grid">
                            <div className="font-medium text-base leading-5">Tiêu chuẩn</div>
                            <div className="text-sm">Nhận hàng từ 2-3 ngày</div>
                        </div>
                        <div className="font-medium text-green-700">Miễn phí</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ShippingMethod
import Container from '@/components/layouts/client/Container'
import { RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import React from 'react'

const ServiceBenefits = () => {
    return (
        <div className="">
            <Container className="flex flex-col md:flex-row justify-between lg:gap-6 gap-4">
                <div className="flex items-center w-full lg:w-1/3 gap-2 bg-surface rounded-xl px-2 py-4">
                    <div className="w-10 h-10 rounded-full bg-red-200 flex items-center justify-center">
                        <Truck className="w-5 h-5 text-brand" />
                    </div>
                    <div className="flex flex-col grid-1">
                        <div className="text-sm lg:text-base font-semibold">Giao hàng nhanh</div>
                        <div className="text-xs lg:text-sm">Đảm bảo giao đúng thời gian</div>
                    </div>
                </div>

                <div className="flex items-center w-full lg:w-1/3 gap-2 bg-surface rounded-xl px-2 py-4">
                    <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center">
                        <RotateCcw className="w-5 h-5 text-success" />
                    </div>
                    <div className="flex flex-col grid-1">
                        <div className="text-sm lg:text-base font-semibold">Đổi trả dễ dàng</div>
                        <div className="text-xs lg:text-sm">Theo chính sách của cửa hàng</div>
                    </div>
                </div>

                <div className="flex items-center w-full lg:w-1/3 gap-2 bg-surface rounded-xl px-2 py-4">
                    <div className="w-10 h-10 rounded-full bg-amber-200 flex items-center justify-center">
                        <ShieldCheck className="w-5 h-5 text-amber-600" />
                    </div>
                    <div className="flex flex-col grid-1">
                        <div className="text-sm lg:text-base font-semibold">Thanh toán tiện lợi</div>
                        <div className="text-xs lg:text-sm">Đa dạng phương thức thanh toán</div>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default ServiceBenefits
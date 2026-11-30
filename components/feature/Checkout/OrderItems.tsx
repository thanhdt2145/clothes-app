
import Image from 'next/image'
import React from 'react'

const OrderItems = () => {
    return (
        <div className="grid gap-2">
            <div className="font-bold text-lg">Đơn hàng (2)</div>
            <div className="flex w-full items-start justify-between gap-4">
                <div className="flex flex-1 min-w-0 gap-3">

                    <div className="relative w-20 aspect-4/5 shrink-0">
                        <Image
                            src="/asset/1.jpg"
                            className="object-cover rounded-lg"
                            alt="Sản phẩm"
                            fill
                            sizes="80px"
                        />
                    </div>

                    <div className="flex flex-1 min-w-0 flex-col gap-1">
                        <div className="font-medium">
                            Áo khoác sơ mi nam
                        </div>
                        <div className="grid">
                            <div className="text-sm text-muted-foreground">
                                Màu: Xanh rêu
                            </div>
                            <div className="text-sm text-muted-foreground">Kích thước: M</div>
                            <div className="text-sm text-muted-foreground">SL: x1</div>
                        </div>
                    </div>
                </div>

                <div className="shrink-0 font-medium">
                    900.000đ
                </div>
            </div>
        </div>
    )
}

export default OrderItems

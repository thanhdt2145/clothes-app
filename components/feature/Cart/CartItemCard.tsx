import { Card, CardContent } from '@/components/ui/card'
import { Tally1 } from 'lucide-react'
import Image from 'next/image'


import React from 'react'

const CartItemCard = ({ item }: any) => {

    console.log('item', item)
    return (
        <Card size='sm' className="p-1 rounded-sm">
            <CardContent className='p-1'>
                <div className="flex justify-between">
                    <div className="flex gap-2">
                        <div className="relative w-14 aspect-3/4 shrink-0">
                            <Image
                                src={item?.image || "/asset/1.jpg"}
                                alt={item?.name}
                                fill
                                sizes="80px"
                                className="rounded-sm object-cover"
                            />
                        </div>
                        <div className="flex flex-col">
                            <div className="text-sm font-semibold">{item?.name}</div>
                            <div className="flex items-center gap-2">
                                <div className="text-sm">Kích thước: {" "} {item?.size}</div>
                                <Tally1 className="size-4" />
                                <div className="-ml-3">Màu sắc: {" "} {item?.color}</div>
                            </div>
                            <div className="">Số lượng:{" "} x{item?.quantity}</div>
                        </div>
                    </div>
                    <div className="">900.000</div>
                </div>
            </CardContent>
        </Card>
    )
}

export default CartItemCard
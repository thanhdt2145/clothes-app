'use client'
import { useOrderStore } from '@/stores/order'
import React from 'react'
import CartItemCard from '../Cart/CartItemCard'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

const OrderSuccess = () => {

  const order = useOrderStore((s) => s.order)
  return (
    <div className="flex flex-col gap-4 items-center justify-center">
      <div className="flex flex-col items-center gap-1">
        <Image src={'/1.svg'} alt='' width={200} height={200} />
        <div className="font-bold text-2xl">Đặt hàng thành công</div>
        <div className="text-base text-gray-400">#hGG của bạn sẽ sớm được giao</div>

      </div>
      <div className="flex gap-2">
        <Button variant="default" className="h-12">Quay về trang chủ</Button>
        <Button variant="default" className="h-12">Trạng thái đơn hàng</Button>
      </div>
    </div>
  )
}

export default OrderSuccess
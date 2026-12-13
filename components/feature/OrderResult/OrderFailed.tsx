'use client'
import React from 'react'
import CartItemCard from '../Cart/CartItemCard'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const OrderFailed = () => {

  return (
    <div className="flex flex-col gap-4 items-center justify-center">
      <div className="flex flex-col items-center gap-1">
        <Image src={'/fail.svg'} alt='' width={200} height={200} />
        <div className="font-bold text-2xl">Đặt hàng thất bại</div>
      </div>
      <div className="flex gap-2">
        <Link href={'/'}><Button variant="default" className="h-12">Về trang chủ</Button></Link>
        <Button variant="default" className="h-12 min-w-25">Thử lại</Button>
      </div>
    </div>
  )
}

export default OrderFailed
import Chip from '@/components/Chip'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Banknote, CreditCard } from 'lucide-react'
import { Crimson_Pro } from 'next/font/google'
import React from 'react'

const PaymentMethod = () => {
  const selected = true
  return (
    <div className="bg-white p-6 rounded-lg grid gap-4">
      <div className="flex items-center gap-2">
        <Chip label='3' className="text-sm font-semibold bg-black rounded-full! leading-0 size-8 p-0! flex justify-center items-center" />
        <div className="text-lg font-semibold">Thanh toán</div>
      </div>
      <RadioGroup className="flex flex-col lg:flex-row">
        <div className={`h-15 flex lg:flex-1 w-full items-center gap-4 border-2 ${selected ? 'border-brand bg-brand-soft' : 'border-gray-200 bg-white'} p-4 rounded-2xl`}>
          <RadioGroupItem value={0} className="border-2"/>
          <div className="flex gap-2 items-center">
            <Banknote className="" />
            <div className="font-medium">Thanh Toán Khi Nhận Hàng (COD)</div>
          </div>
        </div>

        <div className="h-15 flex lg:flex-1 w-full items-center gap-4 border-2 border-gray-200 bg-white p-4 rounded-2xl ">
          <RadioGroupItem value={1} className="border-2" />
          <div className="flex gap-2 items-center">
            <CreditCard className="" />
            <div className="font-medium">Thanh Toán Ngân Hàng</div>
          </div>
        </div>
      </RadioGroup>
    </div>
  )
}

export default PaymentMethod
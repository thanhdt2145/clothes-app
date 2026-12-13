import Chip from '@/components/Chip'
import { formatPrice } from '@/untils/formatPrice'
import React from 'react'

const ProductPrice = ({price}:{price?: number |null}) => {
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-end gap-3">
        <div className="text-lg lg:text-4xl font-bold">{formatPrice(price ?? 0)}</div>
        <div className="text-sm font-medium line-through">{formatPrice(10000)}</div>
      </div>
      <div className="">
        <Chip label={'giảm 20%'} className="bg-success p-0.5 font-semibold" />
      </div>
    </div>
  )
}

export default ProductPrice
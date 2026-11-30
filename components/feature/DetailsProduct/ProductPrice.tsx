import Chip from '@/components/Chip'
import React from 'react'

const ProductPrice = () => {
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-end gap-3">
        <div className="text-lg lg:text-4xl font-bold">900.000</div>
        <div className="text-sm font-medium line-through">1.000.000</div>
      </div>
      <div className="">
        <Chip label={'giảm 20%'} className="bg-success p-0.5 font-semibold" />
      </div>
    </div>
  )
}

export default ProductPrice
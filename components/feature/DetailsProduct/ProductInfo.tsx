import React from 'react'
import ProductHeader from './ProductHeader'
import ProductPrice from './ProductPrice'
import SizePicker from './SizePicker'
import ColorPicker from './ColorPicker'
import QuantityPicker from './QuantityPicker'
import { Separator } from '@/components/ui/separator'
import ProductAction from './ProductAction'

const ProductInfo = () => {
  return (
    <div className="grid gap-4">
        <ProductHeader/>
        <ProductPrice />
        <Separator className="lg:mt-4"/>
        <SizePicker />
        <ColorPicker />
        <QuantityPicker />
        <ProductAction />
    </div>
  )
}

export default ProductInfo
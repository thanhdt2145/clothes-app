import React from 'react'
import MainProductImage from './MainProductImage'
import ImageSlider from './ImageSlider'
import { Product } from '@/types/product'


const   ProductImageGallery = () => {
  return (
    <div className="flex flex-col lg:flex-row lg:justify-start gap-2 lg:gap-5 w-full max-w-100 lg:max-w-155 z-10">
        <ImageSlider/>
        <MainProductImage/>
    </div>
  )
}

export default ProductImageGallery
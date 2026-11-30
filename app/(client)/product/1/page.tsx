import CarouselProduct from '@/components/CarouselProduct'
import ProductImageGallery from '@/components/feature/DetailsProduct/ProductImageGallery'
import ProductInfo from '@/components/feature/DetailsProduct/ProductInfo'
import TitleSection from '@/components/feature/Home/TitleSection'
import Container from '@/components/layouts/client/Container'
import React from 'react'

const page = () => {
  return (
    <div>
      <Container className="grid gap-10">
        <div className="flex flex-col lg:flex-row gap-4 md:gap-10">
          <div className="flex-1">
            <ProductImageGallery />
          </div>
          <div className="flex-1">
            <ProductInfo />
          </div>
        </div>
        <div className="">
          <CarouselProduct titleSection={<TitleSection name={'Sản phẩm liên quan'} url={''} />}/>
        </div>
      </Container>
    </div>
  )
}

export default page
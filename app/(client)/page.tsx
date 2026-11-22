import CarouselProduct from '@/components/CarouselProduct'
import Category from '@/components/feature/Home/Category'
import Hero from '@/components/feature/Home/Hero'
import ServiceBenefits from '@/components/feature/Home/ServiceBenefits'
import TitleSection from '@/components/feature/Home/TitleSection'
import Container from '@/components/layouts/client/Container'
import NewsSiginLater from '@/components/NewsSiginLater'
import React from 'react'

const page = () => {
  return (
    <div className="flex flex-col gap-8!">
      <Hero />
      <Category />
      <CarouselProduct titleSection={<TitleSection name='Sản phẩm nổi bật' url='hihi' />} />
      <CarouselProduct titleSection={<TitleSection name='Sản phẩm thường xuyên bán chạy' url='hihi' />} />
      <ServiceBenefits />
      <NewsSiginLater />
      
    </div>
  )
}

export default page
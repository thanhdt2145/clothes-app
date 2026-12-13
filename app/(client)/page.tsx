import CarouselProduct from '@/components/CarouselProduct'
import Category from '@/components/feature/Home/Category'
import Hero from '@/components/feature/Home/Hero'
import ServiceBenefits from '@/components/feature/Home/ServiceBenefits'
import TitleSection from '@/components/feature/Home/TitleSection'
import Container from '@/components/layouts/client/Container'
import NewsSiginLater from '@/components/NewsSiginLater'
import { getProducts } from '@/services/Product'
import { connection } from 'next/server'
import React from 'react'

const page = async () => {
  await connection();
  const [products] = await Promise.all([
    getProducts(),
  ]);
  console.log('Is array:', Array.isArray(products));
  return (
    <div className="flex flex-col gap-8!">
      <Hero />
      <Category />
      <CarouselProduct products={products} titleSection={<TitleSection name='Sản phẩm nổi bật' url='hihi' />} />
      {/* <CarouselProduct titleSection={<TitleSection name='Sản phẩm thường xuyên bán chạy' url='hihi' />} /> */}
      <ServiceBenefits />
      <NewsSiginLater />
      
    </div>
  )
}

export default page
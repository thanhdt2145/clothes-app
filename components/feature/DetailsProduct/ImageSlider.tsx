'use client'
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import Image from 'next/image'
import React from 'react'
const ImageSlider = () => {

  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const orientation = isDesktop ? 'vertical' : 'horizontal'
  
  return (
    <div className="relative w-full h-20 lg:h-auto md:w-16 lg:w-20 shrink-0 order-1 lg:order-0">
      <Carousel
        orientation={orientation}
        opts={{ align: 'start' }}
        className="absolute inset-0 [&>div]:h-full"
      >
        <CarouselContent className="h-full ml-0 lg:-mt-3">
          {[1, 2, 3, 4, 5, 6, 7].map((item) => (
            <CarouselItem key={item} className="basis-1/5 lg:basis-1/7 pl-1 lg:pl-0 lg:pt-3 h-auto">
              <div className="relative w-full aspect-4/5 overflow-hidden rounded-xl border border-gray-200">
                <Image
                  src="/asset/2.jpg"
                  alt={`Ảnh ${item}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  )
}

export default ImageSlider
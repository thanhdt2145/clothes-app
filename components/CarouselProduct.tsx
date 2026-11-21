import React from 'react'
import Container from './layouts/client/Container'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel'
import ProductCard from './ProductCard'
import Chip from './Chip'
import TitleSection from './feature/Home/TitleSection'

interface CarouselProductProps {
    titleSection?: React.ReactNode;

}
const CarouselProduct = ({titleSection}: CarouselProductProps) => {
    return (
        <div>
            <Container className='grid gap-0 md:gap-2'>
                {titleSection}  
                <Carousel className='w-full min-w-0' opts={{ align: 'start' }}>
                    <CarouselContent >
                        {[1, 2, 3, 4, 5, 6, 7].map((item, index) => (
                            <CarouselItem key={index} className="basis-1/2 md:basis-1/3 lg:basis-1/4 min-w-0">
                                <ProductCard label={<Chip className="absolute top-2 left-2 bg-warning" label={'Hàng mới về'} />} />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden md:block left-2 -top-14 hover:scale-110"/>
                    <CarouselNext className="hidden md:block right-2 -top-14 hover:scale-110"/>
                </Carousel>
            </Container>
        </div>
    )
}

export default CarouselProduct
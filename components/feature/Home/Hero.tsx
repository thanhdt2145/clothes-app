import Image from 'next/image'
import Link from 'next/link'
import Container from '@/components/layouts/client/Container'
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import { Button } from '@/components/ui/button'
import { ArrowRight, Zap } from 'lucide-react'

const slides = [
  { id: 1, src: '/asset/1.jpg', alt: 'Bộ sưu tập mới', focus: '70% 40%' },
  { id: 2, src: '/asset/2.jpg', alt: 'Ưu đãi mùa này', focus: '50% 50%' },
  { id: 3, src: '/asset/3.jpg', alt: 'Hàng mới về', focus: '30% 50%' },
]

const Hero = () => (
  <Container>
    <div className="relative overflow-hidden rounded-lg">
      {/* Lớp dưới: ảnh trượt */}
      <Carousel opts={{ loop: true }}>
        <CarouselContent>
          {slides.map((s, i) => (
            <CarouselItem key={s.id}>
              <div className="relative h-[clamp(230px,103px+32.6vw,520px)]">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1280px) 1280px, 100vw"
                  preload={i === 0}
                  className="object-cover"
                  style={{ objectPosition: s.focus }}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Lớp trên: chữ đứng yên. pointer-events-none để vẫn vuốt được ảnh phía dưới */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-r from-black/65 via-black/30 to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center px-5 md:px-10 lg:px-16">
        <div className="max-w-[16rem] space-y-2 sm:max-w-md sm:space-y-4 lg:max-w-xl lg:space-y-5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 ring-1 ring-white/30 backdrop-blur-sm">
            <Zap className="size-3 text-warning-bg lg:size-4" />
            <span className="text-xs font-semibold text-white lg:text-sm">Bộ sưu tập mới</span>
          </div>

          <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-4xl lg:text-6xl">
            Phong cách sống, <span className="text-warning-bg">giao tận nhà</span>
          </h2>

          <p className="hidden text-white/85 sm:block lg:text-lg">
            Hàng trăm mẫu mới, thanh toán an toàn, đổi trả dễ dàng.
          </p>

          {/* pointer-events-auto để nút bấm được */}
          <div className="pointer-events-auto flex gap-3 pt-1">
            <Link href="/products">
              <Button className="rounded-full bg-brand px-5 text-on-brand hover:bg-brand/90 lg:h-12 lg:px-7">
                Xem sản phẩm <ArrowRight className="ml-1 size-4" />
              </Button>
            </Link>
            <Link href="/collections" className="hidden sm:block">
              <Button variant="outline" className="rounded-full border-white/60 bg-transparent px-5 text-white hover:bg-white/15 hover:text-white lg:h-12 lg:px-7">
                Bộ sưu tập
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  </Container>
)

export default Hero
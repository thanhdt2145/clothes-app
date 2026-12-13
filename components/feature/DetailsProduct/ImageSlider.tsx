"use client";

import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useProductDetailStore } from "@/stores/product-detail-store";
import { useProductImages } from "@/hooks/useProductImage";

const ImageSlider = () => {
  const images = useProductImages();
  const name = useProductDetailStore((s) => s.product?.name ?? "");
  const selectedImageIndex = useProductDetailStore((s) => s.selectedImageIndex);
  const setImageIndex = useProductDetailStore((s) => s.setImageIndex);

  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const orientation = isDesktop ? "vertical" : "horizontal";

  if (images.length === 0) return null;

  return (
    <div className="relative w-full h-20 lg:h-auto md:w-16 lg:w-20 shrink-0 order-1 lg:order-0">
      <Carousel
        orientation={orientation}
        opts={{ align: "start" }}
        className="absolute inset-0 [&>div]:h-full"
      >
        <CarouselContent className="h-full ml-0 lg:-mt-3">
          {images.map((img, index) => (
            <CarouselItem
              key={`${img.src}-${index}`}
              className="basis-1/5 lg:basis-1/7 pl-1 lg:pl-0 lg:pt-3 h-auto"
            >
              <button
                type="button"
                onClick={() => setImageIndex(index)}
                aria-label={`Xem ảnh ${index + 1}`}
                aria-pressed={index === selectedImageIndex}
                className={[
                  "relative block w-full aspect-4/5 overflow-hidden rounded-xl border transition-colors",
                  index === selectedImageIndex
                    ? "border-black"
                    : "border-gray-200 hover:border-gray-400",
                ].join(" ")}
              >
                <Image
                  src={img.src}
                  alt={`${name} - ảnh ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default ImageSlider;
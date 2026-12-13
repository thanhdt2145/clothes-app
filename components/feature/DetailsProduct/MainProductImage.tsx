import { useProductImages } from '@/hooks/useProductImage'
import { useProductDetailStore } from '@/stores/product-detail-store'
import Image from 'next/image'

const MainProductImage = () => {

  const images = useProductImages();
  const selectedImageIndex = useProductDetailStore((s) => s.selectedImageIndex);

  if (images.length === 0) return null;

  // Chưa bấm ảnh nhỏ nào thì index = 0 -> ảnh đầu tiên
  const main = images[selectedImageIndex] ?? images[0];
  return (
    <div className="relative flex-1 aspect-6/7 overflow-hidden rounded-3xl">
      <Image
         key={main.src} // đổi ảnh thì render lại cho mượt
          src={main.src}
          alt='fd'
        fill
        priority
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 60vw, 40vw"
        className="object-cover"
      />
    </div>
  )
}

export default MainProductImage
import Image from 'next/image'
import React from 'react'

const MainProductImage = () => {
  return (
    <div className="relative flex-1 aspect-6/7 overflow-hidden rounded-3xl">
      <Image
        src="/asset/1.jpg"
        alt="Ảnh sản phẩm"
        fill
        priority
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 60vw, 40vw"
        className="object-cover"
      />
    </div>
  )
}

export default MainProductImage
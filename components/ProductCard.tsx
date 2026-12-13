import React from 'react'
import { Card, CardContent } from './ui/card'
import Image from 'next/image'
import { Heart, ImageIcon, Plus, Star } from 'lucide-react'
import { Product } from '@/types/product';
import Link from 'next/link';

interface ProductCardProps {
    label?: React.ReactNode;
    fav?: React.ReactNode;
    addCart?: React.ReactNode;
    rating?: React.ReactNode;
    product: Product
}
const ProductCard = ({ label, fav, addCart, rating, product }: ProductCardProps) => {

    console.log('product carrd ', product)

    const handleAddCart = async () => {
        
    }
    return (
        <Link href={`product/${product.slug}`} className="py-2">
            <Card className="p-0! border-0 shadow-none w-full">
                <CardContent className="p-0 grid gap-2 border-0 shadow-none">
                    <div className="relative w-full aspect-3/4 bg-placeholder rounded-2xl flex items-center justify-center">
                        {/* <ImageIcon className="w-6 h-6 lg:w-10 lg:h-10 text-muted-ink" /> */}
                        <Image src={product.thumbnail} alt='' fill className="object-cover"/>
                        {label}
                        <div className="absolute top-2 right-2">
                            <button className="bg-gray-100 w-8 h-8 md:w-10 md:h-10 rounded-full flex justify-center items-center">
                                <Heart className="size-4 md:size-5" />
                            </button>
                        </div>
                        <div className="absolute bottom-2 right-2">
                            <button className="w-10 h-10 md:w-14 md:h-14 bg-black flex items-center justify-center rounded-full">
                                <Plus className="text-white size-4.5 md:size-5.5" />
                            </button>
                        </div>
                    </div>

                    <div className="px-1 pb-2 lg:pb-6">
                        <div className="text-xs lg:text-sm line-clamp-1 lg:line-clamp-2">
                            {product.name}
                        </div>
                        <div className="flex justify-between">
                            <div className="text-sm lg:text-base font-semibold">690.000</div>
                            <div className="flex gap-1 items-center">
                                <Star className="" size={12} color='#f0b105' fill='#f0b105' />
                                <div className="text-xs lg:text-sm">4.9</div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}

export default ProductCard
import Container from '@/components/layouts/client/Container'
import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export const categories = [
    {
        id: 1,
        image: "/asset/1.jpg",
        name: "Áo thunllllllllllll",
        url: "/categories/ao-thun",
    },
    {
        id: 2,
        image: "/asset/1.jpg",
        name: "Áo sơ mi",
        url: "/categories/ao-so-mi",
    },
    {
        id: 3,
        image: "/asset/2.jpg",
        name: "Áo khoác",
        url: "/categories/ao-khoac",
    },
    {
        id: 4,
        image: "/asset/2.jpg",
        name: "Áo hoodie",
        url: "/categories/ao-hoodie",
    },
    {
        id: 5,
        image: "/asset/1.jpg",
        name: "Áo polo",
        url: "/categories/ao-polo",
    },
    {
        id: 6,
        image: "/asset/1.jpg",
        name: "Quần jean",
        url: "/categories/quan-jean",
    },
    {
        id: 7,
        image: "/asset/2.jpg",
        name: "Quần short",
        url: "/categories/quan-short",
    },
    {
        id: 8,
        image: "/asset/2.jpg",
        name: "Quần tây",
        url: "/categories/quan-tay",
    },
    {
        id: 9,
        image: "/asset/9.jpg",
        name: "Quần jogger",
        url: "/categories/quan-jogger",
    },
    {
        id: 10,
        image: "/asset/2.jpg",
        name: "Váy",
        url: "/categories/vay",
    },
    {
        id: 11,
        image: "/asset/1.jpg",
        name: "Đầm",
        url: "/categories/dam",
    },
    {
        id: 12,
        image: "/asset/2.jpg",
        name: "Chân váy",
        url: "/categories/chan-vay",
    },
    {
        id: 13,
        image: "/asset/3.jpg",
        name: "Giày dép",
        url: "/categories/giay-dep",
    },
    {
        id: 14,
        image: "/asset/1.jpg",
        name: "Túi xách",
        url: "/categories/tui-xach",
    },
    {
        id: 15,
        image: "/asset/1.jpg",
        name: "Phụ kiện",
        url: "/categories/phu-kien",
    },
]

const Category = () => {
    return (
        <section>
            <Container>
                <div className="flex flex-wrap gap-8 items-center">
                    {categories.map((item) => (
                        <div key={item.id} className="col-span-2 w-24 flex flex-col items-center gap-1">
                            <div className="relative size-20 shrink-0 overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    sizes="80px"
                                    className="object-cover rounded-lg"
                                />
                            </div>
                            <div className="line-clamp-1 text-sm">{item.name}</div>
                        </div>
                    ))}
                    <Link href={'/categories'} className="flex flex-col gap-1 transition-all hover:translate-x-1 p-2">
                        <div className="w-20 h-20 bg-gray-100 flex justify-center items-center rounded-lg"><ChevronRight className="size-8 text-gray-300" /></div>
                        <div className=" text-sm text-center">
                            Xem tất cả
                            </div>
                    </Link>
                </div>
            </Container>
        </section>
    )
}

export default Category
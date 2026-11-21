import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const TitleSection = ({ name, url }: { name: string, url: string }) => {
    return (
        <div className="flex justify-between items-center">
            <div className="flex-1 font-bold text-sm md:text-base lg:text-lg">{name}</div>
            <Link href={url} className="flex items-center gap-2">
                <div className="text-xs md:text-sm">Xem tất cả</div>
                <ChevronRight className="w-4 h-4" />
            </Link>
        </div>
    )
}

export default TitleSection
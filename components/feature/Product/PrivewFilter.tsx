import { X } from 'lucide-react'
import React from 'react'

const PrivewFilter = () => {
    return (
        <div className="grid gap-2 px-4">
            <div className="flex justify-between items-center">
                <div className="uppercase text-lg font-bold">Bộ lọc</div>
                <div className="text-sm">Xóa tất cả</div>
            </div>
            <div className="hidden lg:flex flex-wrap gap-2">
                {[1, 2, 3].map((item) => (
                    <div key={item} className="bg-black flex items-center gap-1 p-2 rounded-lg">
                        <div className="text-white text-xs font-medium">Áo</div>
                        <X className="size-4 text-white"/>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default PrivewFilter
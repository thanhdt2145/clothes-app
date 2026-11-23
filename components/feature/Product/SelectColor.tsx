import { Check } from 'lucide-react'
import React from 'react'

const SelectColor = () => {
    return (
        <div className="grid gap-4 px-4">
            <div className="flex justify-between items-center">
                <div className="text-sm font-semibold uppercase">Màu sắc</div>
                <div className="text-sm underline hidden">Xem bảng size</div>
            </div>
            <div className="flex flex-wrap gap-4">
                {[1, 2, 3, 4, 5, 6, 7].map((item) => (
                    <div key={item} className="flex flex-wrap gap-2 items-center">
                        <div className="size-10 rounded-full bg-green-500 ring-2 ring-gray-300 ring-offset-2 ing-offset-white flex items-center justify-center">
                            <Check className="size-5 text-white" />
                        </div>
                    </div>
                ))}

            </div>
        </div>
    )
}

export default SelectColor
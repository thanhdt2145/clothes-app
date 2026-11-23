import { Slider } from '@/components/ui/slider'
import { Tally1 } from 'lucide-react'
import React from 'react'

const PriceFilter = () => {
    return (
        <div className="grid gap-4 px-4">
                <div className="text-sm font-semibold uppercase">Khoảng giá</div>
            <div className="">
                <Slider defaultValue={[0, 100]}
                    max={100}
                    step={5}
                    className="mx-auto w-full max-w-xs" />
                <div className="flex items-center justify-between">
                    <div className="text-sm">
                        Từ: 0
                    </div>
                    <div className="text-sm">Đến: 500</div>
                </div>
            </div>
        </div>
    )
}

export default PriceFilter
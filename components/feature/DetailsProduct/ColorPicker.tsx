import { Check } from 'lucide-react'
import React from 'react'

const ColorPicker = () => {
  return (
    <div className="flex flex-col gap-3">
     <div className="flex items-center gap-1">
       <div className="text-base font-semibold">
        Màu sắc:
      </div>
      <div className="text-lg font-bold">Đỏ</div>
     </div>
      <div className="flex flex-wrap gap-4">
        {[1,2,3,4,5].map((item) => (
          <div key={item} className="uppercase font-medium text-base ring-2 ring-offset-1 rounded-full size-8 bg-green-500 flex items-center justify-center">
            <Check className="size-4 text-white" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default ColorPicker
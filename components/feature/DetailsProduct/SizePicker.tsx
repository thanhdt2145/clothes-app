import React from 'react'

const SizePicker = () => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1">
       <div className="text-base font-semibold">
        Kích thước:
      </div>
      <div className="text-lg font-bold">M</div>
     </div>
      <div className="flex flex-wrap gap-2 lg:gap-4">
        {[1,2,3,4,5].map((item) => (
          <div key={item} className="uppercase font-medium text-base border border-gray-200 rounded-lg size-12 flex items-center justify-center">
            Mxx
          </div>
        ))}
      </div>
    </div>
  )
}

export default SizePicker
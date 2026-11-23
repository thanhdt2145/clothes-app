import React from 'react'

const SelectSize = () => {
    return (
        <div className="grid gap-4 px-4">
            <div className="flex justify-between items-center">
                <div className="text-sm font-semibold uppercase">Kích thước</div>
                <div className="text-sm underline">Xem bảng size</div>
            </div>
            <div className="flex flex-wrap gap-2">
                {[1,2,3,4,5,6,7].map((item) => (
                    <div key={item} className="flex gap-1 items-center">
                    <div className="uppercase text-md font-medium rounded-md border border-gray-200 w-18 md:w-16 lg:w-12 p-3 md:p-1 flex justify-center items-center">M</div>
                </div>
                ))}
            </div>
        </div>
    )
}

export default SelectSize
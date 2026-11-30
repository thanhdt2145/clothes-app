'use client'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useDialogStore } from '@/stores/useDialogStore'
import { SlidersHorizontal } from 'lucide-react'
import React from 'react'

const items = [
    { label: "Light", value: "light" },
    { label: "Dark", value: "dark" },
    { label: "System", value: "system" },
]

const SelectFilter = () => {
    const openDialog = useDialogStore(
        (state) => state.openDialog
    );
    return (
        <div className="flex flex-col md:flex-row gap-3 lg:items-center md:justify-between">
            <div className="text-sm order-1 md:order-0">Đã tìm thấy  10 sản phẩm</div>
            <div className="flex justify-between items-center order-0 md:order-1 md:gap-3">
                <div className="flex items-center gap-1">
                    <div className="text-sm">
                        Sắp xếp :
                    </div>
                    <Select items={items}>
                        <SelectTrigger className="w-50 h-10!">
                            <SelectValue placeholder="Lựa chọn" />
                        </SelectTrigger>
                        <SelectContent className="h-10">
                            <SelectGroup>
                                {items.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
                <div className="block lg:hidden" onClick={() => {
                    openDialog("filter-category-mobile");
                }}>
                    <SlidersHorizontal className="size-6" />
                </div>
            </div>
        </div>
    )
}

export default SelectFilter
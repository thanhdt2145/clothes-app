'use client'
import Chip from '@/components/Chip'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useDialogStore } from '@/stores/useDialogStore'
import React from 'react'

const ShippingAddress = () => {
    const openDialog = useDialogStore(
        (state) => state.openDialog
    )
    const isAddress = 0
    return (
        <div className="bg-white p-6 rounded-lg grid gap-4 shrink-0">
            <div className="flex items-center gap-2">
                <Chip label='1' className="text-sm font-semibold bg-black rounded-full! leading-0 size-8 p-0! flex justify-center items-center" />
                <div className="text-lg font-semibold">Thông tin giao hàng</div>
            </div>
            <div className="">
                {isAddress ?
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                        <div className="grid gap-2">
                            <label>Họ và tên</label>
                            <Input defaultValue="ffff" disabled />
                        </div>


                        <div className="grid gap-2">
                            <label>Số điện thoại</label>
                            <Input defaultValue="ffff" disabled />
                        </div>

                        <div className="grid gap-2 md:col-span-2">
                            <label>Email</label>
                            <Input defaultValue="ffff" disabled />
                        </div>

                        <div className="grid gap-2">
                            <label>Tỉnh / Thành phố</label>
                            <Select>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Chọn tỉnh / thành phố" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="can-tho">Cần Thơ</SelectItem>
                                    <SelectItem value="ho-chi-minh">TP. Hồ Chí Minh</SelectItem>
                                    <SelectItem value="ha-noi">Hà Nội</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <label>Xã / Phường</label>
                            <Select>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Chọn xã / phường" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ninh-kieu">Ninh Kiều</SelectItem>
                                    <SelectItem value="cai-rang">Cái Răng</SelectItem>
                                    <SelectItem value="binh-thuy">Bình Thủy</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2 md:col-span-2">
                            <label>Địa chỉ cụ thể</label>
                            <Input defaultValue="ffff" disabled />
                        </div>
                    </div> :
                    <div className="flex items-center gap-1">
                        <div className="text-muted-foreground">
                            Chưa có địa chỉ
                        </div>
                        <div className=" underline underline-offset-1 cursor-pointer" onClick={() => { openDialog('new-address') }}>thêm địa chỉ</div>
                    </div>}
            </div>
        </div>
    )
}

export default ShippingAddress
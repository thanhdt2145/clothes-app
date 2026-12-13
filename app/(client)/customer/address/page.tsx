'use client'
import AddressItem from '@/components/feature/Customer/AddressItem'
import { RadioGroup } from '@/components/ui/radio-group'
import { Address } from '@/constants/fakeAddresses'
import { useDialogStore } from '@/stores/useDialogStore'
import React from 'react'

const page = () => {

    const openDialog = useDialogStore((s) => s.openDialog)
    const ADDRESS = [
        {
            id: 1,
            fullName: "Nguyễn Văn A",
            phone: "0901234567",
            email: "a@gmail.com",
            province: "Cần Thơ",
            ward: "Ninh Kiều",
            detail: "123 Nguyễn Trãi",
        },
        {
            id: 2,
            fullName: "Trần Văn B",
            phone: "0912345678",
            email: "b@gmail.com",
            province: "Cần Thơ",
            ward: "Cái Răng",
            detail: "456 Đường 30/4",
        },
        {
            id: 3,
            fullName: "Lê Văn C",
            phone: "0987654321",
            email: "c@gmail.com",
            province: "Cần Thơ",
            ward: "Bình Thủy",
            detail: "789 Cách Mạng Tháng 8",
            isDefault: true
        },
    ] as Address[] ;
    return (
        <div className="flex">
            <div className="flex flex-col gap-3 ">
                <div className="text-base font-semibold">Địa chỉ của tôi</div>
                <div className="w-full">
                    {!ADDRESS ? <div>Chưa có địa chỉ, <span className="underline cursor-pointer hover:text-muted-foreground" onClick={() => openDialog('new-address')}>thêm địa chỉ</span></div>
                        : <RadioGroup defaultValue="1" className="flex flex-col">
                            {ADDRESS.map((i: Address) => <AddressItem address={i} key={i.fullName} />)}
                        </RadioGroup>}
                </div>
            </div>
            <div className=""></div>
        </div>
    )
}

export default page
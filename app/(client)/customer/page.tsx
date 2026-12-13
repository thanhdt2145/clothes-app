import { Input } from '@/components/ui/input'
import React from 'react'

const page = () => {
    return (
        <div className="flex">
            <div className="flex flex-col gap-3 md:max-w-2xl w-full">
                <div className="text-base font-semibold">Thông tin cá nhân</div>
                <div className="flex flex-col gap-2">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="name" className="text-sm font-medium shrink-0">
                            Họ và tên
                        </label>
                        <Input className="" disabled value={'Đoàn Thanh Thạnh'} />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="email" className="text-sm font-medium shrink-0">
                            Email
                        </label>
                        <Input className="" disabled value={'dtt2145@gmail.com'} />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="create" className="text-sm font-medium shrink-0">
                            Ngày tham gia
                        </label>
                        <Input className="" disabled value={'20/10/1999'} />
                    </div>
                </div>
            </div>
            <div className=""></div>
        </div>
    )
}

export default page
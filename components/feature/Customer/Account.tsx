import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import React from 'react'

const Account = () => {
    return (
        <div className="p-3 hidden md:block">
            <div className="flex gap-2">
                <Avatar size='lg'>
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <div className="font-semibold">Đoàn Than Thạnh</div>
                    <div className="text-muted leading-2">dfdg@gmail.com</div>
                </div>
            </div>
        </div>
    )
}

export default Account
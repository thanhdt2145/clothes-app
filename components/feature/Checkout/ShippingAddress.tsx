'use client'
import Chip from '@/components/Chip'
import { Input } from '@/components/ui/input'
import { useDialogStore } from '@/stores/useDialogStore'
import { useCheckoutStore } from '@/stores/checkout'
import { Tally1 } from 'lucide-react'

const Field = ({ label, value, className = "" }: { label: string; value: string; className?: string }) => (
    <div className={`grid gap-2 ${className}`}>
        <label>{label}</label>
        <Input value={value} disabled />
    </div>
)

const ShippingAddress = () => {
    const openDialog = useDialogStore((s) => s.openDialog)
    const address = useCheckoutStore((s) => s.address)

    const addressFull = [
        address?.detail,
        address?.ward,
        address?.province,
    ]
        .filter(Boolean)
        .join(", ");
    return (
        <div className="bg-white p-6 rounded-lg grid gap-4 shrink-0">
            <div className="flex items-center gap-2">
                <Chip label='1' className="text-sm font-semibold bg-black rounded-full! leading-0 size-8 p-0! flex justify-center items-center" />
                <div className="text-lg font-semibold">Thông tin giao hàng</div>
            </div>

            {address ? (
                <>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-1">
                            <div className="">{address.fullName}</div>
                            <Tally1 className="size-5" />
                            <div className="-ml-3">{address.phone}</div>
                        </div>
                        <div className="text-base">{addressFull}</div>
                    </div>
                    <div className="underline underline-offset-1 cursor-pointer w-fit" onClick={() => openDialog('new-address')}>
                        Đổi địa chỉ
                    </div>
                </>
            ) : (
                <div className="flex items-center gap-1">
                    <div className="text-muted-foreground">Chưa có địa chỉ</div>
                    <div className="underline underline-offset-1 cursor-pointer" onClick={() => openDialog('new-address')}>
                        thêm địa chỉ
                    </div>
                </div>
            )}
        </div>
    )
}

export default ShippingAddress
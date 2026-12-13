import { Card, CardContent } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Address } from '@/constants/fakeAddresses'
import { Tally1 } from 'lucide-react'
import React from 'react'

const AddressItem = ({ address }: { address: Address }) => {
    const addressFull = [
        address?.detail,
        address?.ward,
        address?.province,
    ]
        .filter(Boolean)
        .join(", ");

        const idString = (id: number): string => String(id);
    return (
        <Card className="relative lg:max-w-3xl w-full">
            <CardContent>
                <div className="flex items-center gap-4 pr-5">
                    <RadioGroupItem id={idString(address.id)} value={'default'} />
                    <label htmlFor={idString(address.id)}>
                        <div className="flex flex-col">
                            <div className="flex items-center gap-1">
                                <div className="text-base">{address.fullName}</div>
                                <Tally1 className="size-5" />
                                <div className="-ml-3 text-base">{address.phone}</div>
                            </div>
                            <div className="text-base">{addressFull}</div>
                        </div>
                    </label>
                </div>
            </CardContent>
            {address.isDefault && <div className="absolute top-2 right-2 bg-black leading-5 text-xs rounded-lg px-2 text-white">Mặc định</div>}
        </Card>
    )
}

export default AddressItem
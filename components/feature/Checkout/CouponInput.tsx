import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { TicketPercent } from 'lucide-react'
import React from 'react'

const CouponInput = () => {
  return (
    <div className="flex items-center gap-2">
        <div className="relative flex-1">
            <Input className="h-10 pl-12" placeholder='Nhập mã khuyến mãi  (Nếu có)'/>
            <TicketPercent className="absolute top-1/2 -translate-y-1/2 left-3 text-muted-foreground"/>
        </div>
        <Button variant={'destructive'} className={'h-10'}>Áp dụng</Button>
    </div>
  )
}

export default CouponInput
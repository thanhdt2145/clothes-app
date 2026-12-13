'use client'
import Chip from '@/components/Chip'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Banknote, CreditCard, Landmark, Wallet } from 'lucide-react'
import { useCheckoutStore } from '@/stores/checkout'
import {
  PAYMENT_METHODS,
  PAYMENT_LABELS,
  ENABLED_PAYMENT_METHODS,
  type PaymentMethod as Method,
} from '@/constants/payment'

const ICONS = { cod: Banknote, bank: CreditCard, momo: Wallet, vnpay: Landmark }

const PaymentMethod = () => {
  const paymentMethod = useCheckoutStore((s) => s.paymentMethod)
  const setPaymentMethod = useCheckoutStore((s) => s.setPaymentMethod)

  return (
    <div className="bg-white p-6 rounded-lg grid gap-4">
      <div className="flex items-center gap-2">
        <Chip label='3' className="text-sm font-semibold bg-black rounded-full! leading-0 size-8 p-0! flex justify-center items-center" />
        <div className="text-lg font-semibold">Thanh toán</div>
      </div>

      <RadioGroup
        value={paymentMethod}
        onValueChange={(v) => setPaymentMethod(v as Method)}
        className="grid grid-cols-1 lg:grid-cols-2"
      >
        {PAYMENT_METHODS.map((m) => {
          const Icon = ICONS[m]
          const enabled = ENABLED_PAYMENT_METHODS.includes(m)
          const selected = paymentMethod === m

          return (
            <label
              key={m}
              htmlFor={m}
              className={`h-15 flex w-full items-center gap-4 border-2 p-4 rounded-2xl
                ${selected ? 'border-brand bg-brand-soft' : 'border-gray-200 bg-white'}
                ${enabled ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}`}
            >
              <RadioGroupItem id={m} value={m} disabled={!enabled} className="border-2" />
              <div className="flex gap-2 items-center">
                <Icon />
                <div className="font-medium">{PAYMENT_LABELS[m]}</div>
                {!enabled && <span className="text-xs text-muted-foreground">(Sắp ra mắt)</span>}
              </div>
            </label>
          )
        })}
      </RadioGroup>
    </div>
  )
}

export default PaymentMethod
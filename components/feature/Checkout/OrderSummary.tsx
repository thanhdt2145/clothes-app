'use client'
import OrderItems from './OrderItems'
import CouponInput from './CouponInput'
import PriceDetails from './PriceDetails'
import PlaceOrderButton from './PlaceOrderButton'
import { selectTotalItems, selectTotalPrice, useCartStore } from '@/stores/useCartStore'
import { useCheckoutStore } from '@/stores/checkout'
import { placeOrder, PlaceOrderInput } from '@/services/Order'


type Props = {
  createOrderAction: (input: PlaceOrderInput) => ReturnType<typeof placeOrder>;
};

const OrderSummary = ({ createOrderAction }: Props) => {
  const items = useCartStore((s) => s.items)
  const totalItems = useCartStore(selectTotalItems)

  const subtotal = useCartStore(selectTotalPrice)
  const SHIPPING_FEE = { standard: 30000, express: 50000}

  const shipping_method = useCheckoutStore((s) => s.shippingMethod)
  const shipping_fee = SHIPPING_FEE[shipping_method]
  const discount = 0
  const totalPrice = subtotal + shipping_fee - discount

  console.log('item checkout', items)
  return (
    <div className="bg-white rounded-lg p-6 grid gap-6">
      <OrderItems items={items} totalItem={totalItems} />
      <CouponInput />
      <PriceDetails 
        discount={discount}
        shipping_fee={shipping_fee}
        subtotal={subtotal}
        totalPrice={totalPrice}/>
      <PlaceOrderButton createOrderAction={createOrderAction} />
    </div>
  )
}

export default OrderSummary
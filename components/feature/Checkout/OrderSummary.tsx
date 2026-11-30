import React from 'react'
import OrderItems from './OrderItems'
import CouponInput from './CouponInput'
import PriceDetails from './PriceDetails'
import PlaceOrderButton from './PlaceOrderButton'

const OrderSummary = () => {
  return (
    <div className="bg-white rounded-lg p-6 grid gap-6">
      <OrderItems />
      <CouponInput />
      <PriceDetails />
      <PlaceOrderButton />
    </div>
  )
}

export default OrderSummary
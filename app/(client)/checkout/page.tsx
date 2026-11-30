import NewAddress from '@/components/Dialog/NewAddress'
import OrderSummary from '@/components/feature/Checkout/OrderSummary'
import PaymentMethod from '@/components/feature/Checkout/PaymentMethod'
import ShippingAddress from '@/components/feature/Checkout/ShippingAddress'
import ShippingMethod from '@/components/feature/Checkout/ShippingMethod'
import Container from '@/components/layouts/client/Container'
import React from 'react'

const page = () => {
  return (
    <Container className="flex flex-col md:flex-row items-start gap-8">
      <div className="flex-2 flex flex-col gap-4 *:shrink-0">
        <ShippingAddress />
        <ShippingMethod />
        <PaymentMethod />
      </div>

      <div className="flex-1 sticky top-24 self-start">
        <OrderSummary />
      </div>
    </Container>
  )
}

export default page
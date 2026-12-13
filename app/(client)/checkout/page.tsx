import NewAddress from '@/components/Dialog/NewAddress'
import CheckoutGuard from '@/components/feature/Checkout/CheckoutGuard'
import OrderSummary from '@/components/feature/Checkout/OrderSummary'
import PaymentMethod from '@/components/feature/Checkout/PaymentMethod'
import ShippingAddress from '@/components/feature/Checkout/ShippingAddress'
import ShippingMethod from '@/components/feature/Checkout/ShippingMethod'
import Container from '@/components/layouts/client/Container'
import { placeOrder, PlaceOrderInput } from '@/services/Order'
import { redirect } from 'next/navigation'

import React from 'react'

const page = () => {
  async function createOrderAction(input: PlaceOrderInput) {
    "use server";
    const res = await placeOrder(input);
    if ("payUrl" in res && res.payUrl) redirect(res.payUrl); // MoMo
    return res; // cod / bank / lỗi: giữ nguyên như cũ
  }
  return (
    <Container className="flex flex-col md:flex-row items-start gap-8">
      <CheckoutGuard />
      <div className="flex-2 flex flex-col gap-4 *:shrink-0">
        <ShippingAddress />
        <ShippingMethod />
        <PaymentMethod />
      </div>

      <div className="flex-1 sticky top-24 self-start">
        <OrderSummary createOrderAction={createOrderAction} />
      </div>
    </Container>
  )
}

export default page
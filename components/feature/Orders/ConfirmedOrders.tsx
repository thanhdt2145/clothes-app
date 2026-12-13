import { Order } from '@/types/orders'
import React from 'react'

interface Props {
  orders: Order[]
}
const ConfirmedOrders = ({orders}: Props) => {
  console.log('order còmirm', orders)
  return (
    <div className="flex flex-col">
      {orders.map((item) =>(
        <div key={item._id} className="">{item._id}</div>
      ))}
    </div>
  )
}

export default ConfirmedOrders
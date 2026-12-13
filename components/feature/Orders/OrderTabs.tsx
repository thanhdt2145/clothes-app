"use client";

import CancelledOrders from "@/components/feature/Orders/CancelledOrders";
import CompletedOrders from "@/components/feature/Orders/CompletedOrders";
import ConfirmedOrders from "@/components/feature/Orders/ConfirmedOrders";
import PendingOrders from "@/components/feature/Orders/PendingOrders";
import ShippingOrders from "@/components/feature/Orders/ShippingOrders";
import { Order } from "@/types/orders";
import { useState } from "react";

const ORDER_STATUS = [
  { id: 1, value: "pending", name: "Chờ xác nhận" },
  { id: 2, value: "confirmed", name: "Đã xác nhận" },
  { id: 3, value: "shipping", name: "Đang giao hàng" },
  { id: 4, value: "completed", name: "Đã giao hàng" },
  { id: 5, value: "cancelled", name: "Đã hủy" },
] as const;

type OrderStatus = (typeof ORDER_STATUS)[number]["value"];

interface Props {
    orders: Order[]
}
const OrderTabs = ({orders} : Props) => {
  const [activeStatus, setActiveStatus] =
    useState<OrderStatus>("pending");

  return (
    <div className="flex flex-col gap-2">
      <div className="flex w-full flex-row gap-3 overflow-x-auto md:justify-between">
        {ORDER_STATUS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveStatus(item.value)}
            className={`shrink-0 rounded-lg px-4 leading-9 text-center text-sm transition-colors md:flex-1 ${
              activeStatus === item.value
                ? "bg-black text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div>
  {activeStatus === "pending" && (
    <PendingOrders orders={orders.filter((item) => item.status === "pending")} />
  )}

  {activeStatus === "confirmed" && (
    <ConfirmedOrders orders={orders.filter((item) => item.status === "confirmed")} />
  )}

  {/* {activeStatus === "shipping" && (
    <ShippingOrders orders={orders.filter((item) => item.status === "shipping")} />
  )}

  {activeStatus === "completed" && (
    <CompletedOrders orders={orders.filter((item) => item.status === "completed")} />
  )}

  {activeStatus === "cancelled" && (
    <CancelledOrders orders={orders.filter((item) => item.status === "cancelled")} />
  )} */}
</div>
    </div>
  );
};

export default OrderTabs;
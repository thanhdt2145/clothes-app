"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCheckoutStore } from "@/stores/checkout";

const CheckoutGuard = () => {
  const router = useRouter();

  const orderCompleted = useCheckoutStore(
    (s) => s.orderCompleted
  );

  useEffect(() => {
    if (orderCompleted) {
      router.replace("/");
    }
  }, [orderCompleted, router]);

  return null;
};

export default CheckoutGuard;
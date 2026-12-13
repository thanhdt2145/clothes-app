import { Button } from '@/components/ui/button'
import { placeOrder, PlaceOrderInput } from '@/services/Order';
import { useCheckoutStore } from '@/stores/checkout';
import { useCartStore } from '@/stores/useCartStore';
import { useRouter } from "next/navigation";
import React, { useState } from 'react'
import { toast } from 'sonner';

type Props = {
  createOrderAction: (input: PlaceOrderInput) => ReturnType<typeof placeOrder>;
};
const PlaceOrderButton = ({createOrderAction}: Props) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const { address, shippingMethod, paymentMethod } = useCheckoutStore();

  const handleOrder = async () => {
    if (!address) return toast.error("Vui lòng chọn địa chỉ giao hàng");

    setLoading(true);
    const res = await createOrderAction({
      items: items.map((i) => ({ variantId: i.variantId, quantity: i.quantity })),
      shippingAddress: address,
      shippingMethod,
      paymentMethod,
    });
    setLoading(false);

    if ("error" in res) return toast.error(res.error);

    clearCart();
    router.push(`/order-success?id=${res.orderId}`);
  };

  return (
    <Button
      className="w-full h-12 bg-brand"
      onClick={handleOrder}
      disabled={loading || items.length === 0}
    >
      {loading ? "Đang xử lý..." : "Đặt Hàng"}
    </Button>
  );
};

export default PlaceOrderButton;

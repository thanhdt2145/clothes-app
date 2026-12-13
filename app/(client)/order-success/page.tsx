import Link from "next/link";
import { isValidObjectId } from "mongoose";
import { notFound, redirect } from "next/navigation";
import { Order } from "@/models/Order";
import { BANK } from "@/constants/bank";
import { getUserId } from "@/lib/getUserId";
import dbConnect from "@/lib/mongodb";
import AutoRefresh from "@/components/feature/Checkout/AutoRefresh";
import { cancelOrder, markOrderPaid } from "@/services/Order";
import { MOMO_PENDING_CODES, queryMomoPayment } from "@/lib/momo";
import OrderSuccess from "@/components/feature/OrderResult/OrderSuccess";
import Image from "next/image";
import Container from "@/components/layouts/client/Container";
import OrderFailed from "@/components/feature/OrderResult/OrderFailed";

const page = async ({
  searchParams,
}: {
  searchParams: Promise<{ id?: string; orderId?: string }>;
}) => {
  const sp = await searchParams;
  const id = sp.id ?? sp.orderId; // cod/bank dùng id, MoMo trả về orderId
  if (!id || !isValidObjectId(id)) notFound();

  const userId = await getUserId();
  if (!userId) redirect("/login");

  await dbConnect();
  const order = await Order.findOne({ _id: id, user: userId }).lean();
  if (!order) notFound();

  const isMomo = order.paymentMethod === "momo";

  // MoMo: đơn còn pending -> hỏi MoMo trạng thái thật
  if (isMomo && order.paymentStatus === "pending") {
    const r = await queryMomoPayment(String(order._id));

    if (r.resultCode === 0) {
      await markOrderPaid(String(order._id), r.amount, String(r.transId));
      redirect(`/order-success?id=${id}`);
    }
    if (!MOMO_PENDING_CODES.includes(r.resultCode)) {
      await cancelOrder(String(order._id)); // hủy, hết hạn: hoàn kho
      redirect(`/order-success?id=${id}`);
    }

    return (
      <div className="mx-auto max-w-md space-y-3 p-4">
        <AutoRefresh />
        <p>Đang xác nhận thanh toán...</p>
      </div>
    );
  }

  // MoMo: thất bại hoặc bị hủy
  if (isMomo && order.paymentStatus === "failed") {
    return (
      <OrderFailed />
    );
  }

  const code = `DH${String(order._id).slice(-6).toUpperCase()}`;
  const qr =
    `https://img.vietqr.io/image/${BANK.id}-${BANK.account}-compact2.png` +
    `?amount=${order.totalPrice}&addInfo=${code}&accountName=${encodeURIComponent(BANK.owner)}`;
  return (
    <Container>
      <div className="">
        {/* <h1 className="text-xl font-bold">Đặt hàng thành công</h1>
        <p>Mã đơn: {code}</p> */}
        
        {order.paymentMethod === "bank" ? (
          <div className="space-y-1 rounded-lg border bg-gray-50 p-4">
            <p>Ngân hàng: {BANK.name}</p>
            <p>Số tài khoản: {BANK.account}</p>
            <p>Chủ tài khoản: {BANK.owner}</p>
            <p>
              Nội dung: <b>{code}</b>
            </p>

            <img src={qr} alt="QR chuyển khoản" className="mx-auto mt-2 w-56" />
          </div>
        ) : isMomo ? (
          <OrderSuccess />
        ) : (
          <p>Bạn sẽ thanh toán đ khi nhận hàng.</p>
        )}
      </div>
    </Container>
  );
};

export default page;
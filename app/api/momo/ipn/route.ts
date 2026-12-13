import dbConnect from "@/lib/mongodb";
import { verifyMomoIpn } from "@/lib/momo";
import { cancelOrder, markOrderPaid } from "@/services/Order";


export async function POST(req: Request) {
  const body = await req.json();

  if (!verifyMomoIpn(body)) {
    return new Response("Invalid signature", { status: 400 });
  }

  await dbConnect();
  if (body.resultCode === 0) {
    await markOrderPaid(body.orderId, body.amount, body.transId);
  } else {
    await cancelOrder(body.orderId); // hủy hoặc thất bại: hoàn kho
  }

  return new Response(null, { status: 204 });
}
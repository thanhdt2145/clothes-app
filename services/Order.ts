// services/order.service.ts
import { Order } from "@/models/Order";
import Product from "@/models/Product";
import ProductVariant from "@/models/ProductVariant";
import { SHIPPING_FEE, type ShippingMethod } from "@/constants/shipping";
import { ENABLED_PAYMENT_METHODS, type PaymentMethod } from "@/constants/payment";
import dbConnect from "@/lib/mongodb";
import { getUserId } from "@/lib/getUserId";
import { Address } from "@/constants/fakeAddresses";
import { createMomoPayment } from "@/lib/momo";

export type PlaceOrderInput = {
  items: { variantId: string; quantity: number }[];
  shippingAddress: Address;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
};

type CreateOrderInput = PlaceOrderInput & { userId: string; shippingFee: number };

export const getMyOrders = async (userId: string) => {
  await dbConnect();

  const orders = await Order.find({ user : userId })
    .sort({ createdAt: -1 })
    .lean();

  console.log("userId query:", userId);
  console.log("orders found:", orders.length);

  return orders;
};

export async function createOrder({
  userId,
  items,
  shippingAddress,
  shippingMethod,
  shippingFee,
  paymentMethod,
}: CreateOrderInput) {
  const orderItems = [];
  const deducted: { variantId: string; quantity: number }[] = [];
  let subtotal = 0;

  try {
    for (const { variantId, quantity } of items) {
      const variant = await ProductVariant.findOneAndUpdate(
        { _id: variantId, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } },
        { new: true }
      );
      if (!variant) throw new Error("Sản phẩm đã hết hàng");
      deducted.push({ variantId, quantity });

      const product = await Product.findById(variant.productId).lean();
      if (!product) throw new Error("Không tìm thấy sản phẩm");

      orderItems.push({
        variantId,
        productId: product._id,
        name: product.name,
        image: product.thumbnail,
        size: variant.size,
        color: variant.color,
        price: variant.price,
        quantity,
      });
      subtotal += variant.price * quantity;
    }

    return await Order.create({
      user: userId,
      items: orderItems,
      shippingAddress,
      shippingMethod,
      shippingFee,
      totalPrice: subtotal + shippingFee,
      paymentMethod,
    });
  } catch (e) {
    // Có lỗi giữa chừng thì hoàn lại kho đã trừ
    await Promise.all(
      deducted.map((d) =>
        ProductVariant.updateOne({ _id: d.variantId }, { $inc: { stock: d.quantity } })
      )
    );
    throw e;
  }
}

export async function placeOrder(input: PlaceOrderInput) {
  try {
    if (!ENABLED_PAYMENT_METHODS.includes(input.paymentMethod)) {
      return { error: "Phương thức thanh toán chưa được hỗ trợ" };
    }
    if (!(input.paymentMethod in { cod: 1, bank: 1 }) && false) return { error: "" };
    if (!(input.shippingMethod in SHIPPING_FEE)) {
      return { error: "Phương thức vận chuyển không hợp lệ" };
    }
    if (
      input.items.length === 0 ||
      input.items.some((i) => !Number.isInteger(i.quantity) || i.quantity < 1)
    ) {
      return { error: "Giỏ hàng không hợp lệ" };
    }

    await dbConnect(); // hàm kết nối Mongo của bạn
    const userId = await getUserId(); // đọc session/JWT của bạn
    if (!userId) return { error: "Vui lòng đăng nhập" };

    const order = await createOrder({
      ...input,
      userId,
      shippingFee: SHIPPING_FEE[input.shippingMethod],
    });

    console.log('input.paymentMethod', input.paymentMethod)
    if (input.paymentMethod === "momo") {
      try {
        const payUrl = await createMomoPayment({
          orderId: String(order._id),
          amount: order.totalPrice,
          orderInfo: `Thanh toan don ${order._id}`,
        });
        return { orderId: String(order._id), payUrl };
      } catch (e) {
        await cancelOrder(String(order._id)); // gọi MoMo lỗi thì hoàn kho
        throw e;
      }
    }
    return { orderId: String(order._id) };
  } catch (e) {
    console.error("[placeOrder]", e); // thêm dòng này
    return { error: e instanceof Error ? e.message : "Đặt hàng thất bại" };
  }
}

export async function cancelOrder(orderId: string) {
  const order = await Order.findOneAndUpdate(
    { _id: orderId, paymentStatus: "pending" },
    { paymentStatus: "failed" }
  );
  if (!order) return; // đã paid hoặc đã hủy rồi, không hoàn kho lần 2
  await Promise.all(
    order.items.map((i: { variantId: any; quantity: any; }) =>
      ProductVariant.updateOne({ _id: i.variantId }, { $inc: { stock: i.quantity } })
    )
  );
}

export async function markOrderPaid(orderId: string, amount: number, transId: string) {
  // chỉ đổi khi đơn còn pending và đúng số tiền; gọi lặp cũng không sao
  return Order.findOneAndUpdate(
    { _id: orderId, paymentStatus: "pending", totalPrice: amount },
    { paymentStatus: "paid", paidAt: new Date(), transactionId: String(transId) }
  );
}

export async function getOrderPaymentStatus(orderId: string, userId: string) {
  const order = await Order.findOne({ _id: orderId, user: userId })
    .select("paymentStatus")
    .lean();
  return order?.paymentStatus ?? null;
}
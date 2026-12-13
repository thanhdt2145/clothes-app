import OrderTabs from "@/components/feature/Orders/OrderTabs";
import { getUserId } from "@/lib/getUserId";
import { getMyOrders } from "@/services/Order";


const Page = async () => {
  const userId = await getUserId();

  const orders = await getMyOrders(userId);

  console.log('orderpage', orders)
  return (
    <div className="flex flex-col gap-3">
      <div className="text-base font-semibold">Đơn hàng của tôi</div>
      <OrderTabs orders={JSON.parse(JSON.stringify(orders))}/>
    </div>
  );
};

export default Page;
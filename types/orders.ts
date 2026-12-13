export interface OrderItem {
  productId: string;
  variantId: string;
  name: string;
  slug: string;
  thumbnail: string;
  size: string | null;
  color: string | null;
  price: number;
  quantity: number;
}

export interface Order {
  _id: string;
  userId: string;
  status: "pending" | "confirmed" | "shipping" | "completed" | "cancelled";
  items: OrderItem[];
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}
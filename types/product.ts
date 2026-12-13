// types/product.ts
// Chỉ có MỘT kiểu cho mỗi thứ, dùng ở mọi nơi phía frontend.
// Mọi id đều là string (đã chuyển từ ObjectId ở services).

export type ColorImage = {
  color: string;
  images: string[];
};

export type Variant = {
  _id: string;
  productId: string;
  sku: string;
  size: string | null;
  color: string | null;
  price: number;
  stock: number;
  isDefault: boolean;
  image?: string; // ảnh theo màu của variant (chỉ có khi lấy từ danh sách)
};

export type Product = {
  _id: string;
  name: string;
  slug: string;
  thumbnail?: string;
  description?: string;
  hasSize: boolean;
  hasColor: boolean;
  colorImage: ColorImage[];
  // Chỉ có khi lấy từ danh sách (getProducts), dùng cho ProductCard.
  // Ở trang chi tiết thì lấy toàn bộ variants riêng.
  defaultVariant?: Variant | null;
};

export type CartItem = {
  variantId: string;
  productId: string;
  sku: string;
  name: string;
  slug: string;
  image?: string;
  size: string | null;
  color: string | null;
  price: number;
  stock: number;
  quantity: number;
};
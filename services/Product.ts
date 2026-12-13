import { Types } from "mongoose";
import dbConnect from "@/lib/mongodb";
import ProductModel from "@/models/Product";
import ProductVariant from "@/models/ProductVariant";
import type { ColorImage, Product, Variant } from "@/types/product";

// ===== Kiểu thô từ MongoDB: chỉ dùng trong file này, không export =====
type ProductDoc = {
  _id: Types.ObjectId;
  name: string;
  slug: string;
  thumbnail?: string;
  colorImage?: ColorImage[];
  decsription?: string; // DB đang lưu sai chính tả
  hasSize?: boolean;
  hasColor?: boolean;
};

type VariantDoc = {
  _id: Types.ObjectId;
  productId: Types.ObjectId;
  sku: string;
  size?: string | null;
  color?: string | null;
  price: number;
  stock?: number;
  isDefault?: boolean;
};

// ===== Chuyển document -> object thuần (string id) cho client =====
const toVariant = (v: VariantDoc): Variant => ({
  _id: String(v._id),
  productId: String(v.productId),
  sku: v.sku,
  size: v.size ?? null,
  color: v.color ?? null,
  price: v.price,
  stock: v.stock ?? 0,
  isDefault: !!v.isDefault,
});

const toProduct = (p: ProductDoc): Product => ({
  _id: String(p._id),
  name: p.name,
  slug: p.slug,
  thumbnail: p.thumbnail,
  description: p.decsription,
  hasSize: !!p.hasSize,
  hasColor: !!p.hasColor,
  colorImage: (p.colorImage ?? []).map((c) => ({
    color: c.color,
    images: c.images ?? [],
  })),
});

const getVariantImage = (product: Product, variant: Variant) =>
  product.colorImage.find((c) => c.color === variant.color)?.images?.[0] ??
  product.thumbnail;

// ===== Danh sách sản phẩm (có defaultVariant) =====
export async function getProducts(): Promise<Product[]> {
  await dbConnect();

  const docs = await ProductModel.find({ status: "active" }).lean<ProductDoc[]>();

  const variantDocs = await ProductVariant.find({
    productId: { $in: docs.map((p) => p._id) },
    isDefault: true,
  }).lean<VariantDoc[]>();

  return docs.map((doc) => {
    const product = toProduct(doc);
    const vDoc = variantDocs.find((v) => String(v.productId) === product._id);
    const variant = vDoc ? toVariant(vDoc) : null;

    return {
      ...product,
      defaultVariant: variant
        ? { ...variant, image: getVariantImage(product, variant) }
        : null,
    };
  });
}

// ===== Chi tiết sản phẩm: product + toàn bộ variants =====
export async function getProductBySlug(
  slug: string
): Promise<{ product: Product; variants: Variant[] } | null> {
  await dbConnect();

  const doc = await ProductModel.findOne({ slug, status: "active" }).lean<ProductDoc>();
  if (!doc) return null;

  const variantDocs = await ProductVariant.find({ productId: doc._id }).lean<VariantDoc[]>();

  return {
    product: toProduct(doc),
    variants: variantDocs.map(toVariant),
  };
}
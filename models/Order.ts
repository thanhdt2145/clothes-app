// models/Order.ts
import { Schema, model, models, Types } from "mongoose";
import { PAYMENT_METHODS } from "@/constants/payment";

const orderItemSchema = new Schema(
  {
    variantId: { type: Types.ObjectId, ref: "ProductVariant", required: true },
    productId: { type: Types.ObjectId, ref: "Product", required: true },
    name: String,
    image: String,
    size: String,
    color: String,
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const orderSchema = new Schema(
  {
    user: { type: Types.ObjectId, ref: "User", required: true },
    items: { type: [orderItemSchema], required: true },
    shippingAddress: { fullName: String, phone: String, address: String },
    shippingMethod: { type: String, enum: ["standard", "express"], required: true },
    shippingFee: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    paymentMethod: { type: String, enum: PAYMENT_METHODS, required: true },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "shipping", "completed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const Order = models.Order || model("Order", orderSchema);
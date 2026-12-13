import { model,models, Schema } from "mongoose";

const VariantShema = new Schema ({
    productId: { type: Schema.Types.ObjectId, ref: 'Product'},
    sku: { type: String, require: true, unique: true},
    size: { type: String, default: null},
    color: { type: String, default: null},
    price: { type: Number, required: true},
    stock: { type: Number, default: 0},
    isDefault: { type: Boolean, default: false}
},
{
    timestamps: true
})

VariantShema.index({ productId: 1, size: 1, color: 1}, {unique: true})
export default models.ProductVariant || model("ProductVariant", VariantShema)
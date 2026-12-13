import { model,models, Schema } from "mongoose";

const ProductShema = new Schema ({
    name: { type: String, required: true},
    slug: { type: String, require: true, unique: true},
    thumbnail: String,
    colorImage: [
        {
            color: String,
            images: [String]
        }
    ],
    decsription: String,
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category'},
    hasSize: { type: Boolean, default: false},
    hasColor: { type: Boolean, default: false},
    status: { type: String, enum: ["active","hidden"], default: "active"}
},
{
    timestamps: true
})

export default models.Product || model("Product", ProductShema)
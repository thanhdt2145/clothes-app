import { model,models, Schema } from "mongoose";

const CategoryShema = new Schema ({
    id: { type: Schema.Types.ObjectId},
    name: { type: String, required: true},
    status: { type: String, enum: ["active","hidden"], default: "active"}
},
{
    timestamps: true
})

export default models.Category || model("Category", CategoryShema)
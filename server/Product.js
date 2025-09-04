import mongoose, { Schema } from "mongoose";

const ProductSchema = Schema({
    productName: { type: String, required: true },
    description: { type: String, required: true},
    price: { type: Number, required: true },
    oldPrice: { type: Number, required: true },
    category: { type: String, required: true },
});

export const Product = mongoose.model("Product", ProductSchema);

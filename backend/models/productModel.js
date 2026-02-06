import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: String,
    sku: { type: String, unique: true },
    price: Number,
    stock: Number,
    category: String,
})

export const Product = mongoose.model("Product", productSchema)
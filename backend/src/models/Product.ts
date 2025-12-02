import mongoose, { Schema, Document } from 'mongoose';

export interface ProductDocument extends Document {
  title: string;
  description: string;
  images: string[];
  price: number;
  stock: number;
  category: string;
}

const ProductSchema = new Schema<ProductDocument>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  images: [{ type: String }],
  price: { type: Number, required: true },
  stock: { type: Number, required: true },
  category: { type: String, required: true }
}, { timestamps: true });

export const Product = mongoose.model<ProductDocument>('Product', ProductSchema);

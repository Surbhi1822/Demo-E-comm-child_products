import mongoose, { Schema, Document } from 'mongoose';

export interface OrderDocument extends Document {
  user: mongoose.Types.ObjectId;
  products: { product: mongoose.Types.ObjectId; qty: number }[];
  total: number;
}

const OrderSchema = new Schema<OrderDocument>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  products: [
    {
      product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
      qty: { type: Number, required: true, min: 1 }
    }
  ],
  total: { type: Number, required: true }
}, { timestamps: true });

export const Order = mongoose.model<OrderDocument>('Order', OrderSchema);

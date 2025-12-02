import mongoose, { Schema, Document } from 'mongoose';

export interface PushSubscriptionDocument extends Document {
  user: mongoose.Types.ObjectId;
  subscription: any;
}

const PushSubscriptionSchema = new Schema<PushSubscriptionDocument>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  subscription: { type: Object, required: true }
}, { timestamps: true });

export const PushSubscription = mongoose.model<PushSubscriptionDocument>('PushSubscription', PushSubscriptionSchema);

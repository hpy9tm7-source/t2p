import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Item = mongoose.models.Item || mongoose.model('Item', itemSchema);

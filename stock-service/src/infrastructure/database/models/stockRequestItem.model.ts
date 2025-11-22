import mongoose, { Document, Schema } from "mongoose";

export interface StockRequestItemDocument extends Document {
  requestId: string;
  productId: string;
  requestedQty: number;
  approvedQty: number;
  status: "PENDING" | "APPROVED" | "REJECTED";
}

const stockRequestItemSchema = new Schema(
  {
    requestId: { type: String, required: true },
    productId: { type: String, required: true },
    requestedQty: { type: Number, required: true },
    approvedQty: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED"],
      default: "PENDING",
    },
  },
  { timestamps: true }
);

export const StockRequestItem =
  mongoose.model<StockRequestItemDocument>("StockRequestItem", stockRequestItemSchema);

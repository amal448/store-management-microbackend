import mongoose, { Document, Schema } from "mongoose";

// Interface for a single branch inventory document
export interface BranchInventoryDocument extends Document {
  branchId: string;
  productId: string;
  stock: number;
}

const branchInventorySchema = new Schema<BranchInventoryDocument>({
  branchId:String,
  productId:String,
  stock: { type: Number, default: 0 },
});

export const BranchInventory = mongoose.model<BranchInventoryDocument>("BranchInventory", branchInventorySchema);

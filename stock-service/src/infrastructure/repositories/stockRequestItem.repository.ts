// StockRequestItemRepository.ts
import { IStockRequestItemRepository } from "../../domain/repositories/stockRequestItem.repository";
import { StockRequestItem, StockRequestItemDocument } from "../database/models/stockRequestItem.model";

export class StockRequestItemRepository implements IStockRequestItemRepository {
  async createManyItems(items: { requestId: string; productId: string; requestedQty: number }[]): Promise<StockRequestItemDocument[]> {
    return StockRequestItem.insertMany(items);
  }

  async findByRequestId(requestId: string): Promise<StockRequestItemDocument[]> {
    return StockRequestItem.find({ requestId });
  }

  async findById(id: string): Promise<StockRequestItemDocument | null> {
    return StockRequestItem.findById(id);
  }
}

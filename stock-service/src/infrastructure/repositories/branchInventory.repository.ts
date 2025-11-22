// BranchInventoryRepository.ts
import { IBranchInventoryRepository } from "../../domain/repositories/branchInventory.repository";
import { BranchInventory } from "../database/models/branchInventory.model";

export class BranchInventoryRepository implements IBranchInventoryRepository {
  async addStock(branchId: string, productId: string, qty: number): Promise<void> {
    const inv = await BranchInventory.findOne({ branchId, productId });
    if (inv) {
      inv.stock += qty;
      await inv.save();
    } else {
      await BranchInventory.create({ branchId, productId, stock: qty });
    }
  }
}

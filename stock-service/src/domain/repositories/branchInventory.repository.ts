// IBranchInventoryRepository.ts
export interface IBranchInventoryRepository {
  addStock(branchId: string, productId: string, qty: number): Promise<void>;
}

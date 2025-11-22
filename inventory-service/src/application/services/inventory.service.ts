// src/application/services/inventory.service.ts
import { ProductRepository } from "../../domain/repositories/product.repository";
import { ProductEntity } from "../../domain/entities/product.entity";
import { AuthenticatedUser } from "../../domain/entities/user.entity";

function generateSKU(name: string, brand?: string, unit?: string) {
  const base = name.slice(0, 3).toUpperCase();
  const brandPart = brand ? brand.slice(0, 3).toUpperCase() : "GEN";
  const unitPart = unit ? unit.replace(/\s+/g, '').toUpperCase() : "STD";
  return `${base}-${brandPart}-${unitPart}-${Date.now()}`;
}

export class InventoryService {
  constructor(private productRepo: ProductRepository) { }

  async addProduct(user: AuthenticatedUser, data: ProductEntity) {
    this.ensureAdmin(user);
    const existing = await this.productRepo.findOne(data.name, data.unit, data.brand);

    if (existing) {
      throw new Error("Product already exists in this branch");
    }

    let sku: string;
    let product: ProductEntity | null;

    do {
      sku = generateSKU(data.name, data.brand, data.unit);
      product = await this.productRepo.findBySKU(sku);
    } while (product); // repeat if product exists

    data.sku = sku;       // <-- assign generated SKU
    data.createdBy = user.id;

    return this.productRepo.create(data);
  }


  async updateProduct(user: AuthenticatedUser, id: string, data: Partial<ProductEntity>) {
    this.ensureManagerOrAdmin(user);
    return this.productRepo.update(id, data);
  }

  async getProducts() {
    return this.productRepo.findAll();
  }

  async getProductById(id: string) {
    const product = await this.productRepo.findById(id);
    if (!product) throw new Error("Product not found");
    return product;
  }

  async deleteProduct(user: AuthenticatedUser, id: string) {
    this.ensureAdmin(user);
    return this.productRepo.delete(id);
  }

  private ensureAdmin(user: AuthenticatedUser) {
    if (user.role !== "admin") throw new Error("Forbidden: Admin only");
  }

  private ensureManagerOrAdmin(user: AuthenticatedUser) {
    if (!["admin", "manager"].includes(user.role)) {
      throw new Error("Forbidden: Manager/Admin only");
    }
  }
}

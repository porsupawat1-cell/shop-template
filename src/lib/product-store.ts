import { products } from "@/data/products";
import type { Product } from "@/types/product";

type ProductStore = {
  items: Product[];
  nextId: number;
};

const globalStore = globalThis as typeof globalThis & {
  productStore?: ProductStore;
};

export const productStore = (globalStore.productStore ??= {
  items: products.map((product) => ({ ...product })),
  nextId: Math.max(0, ...products.map((p) => p.id)) + 1,
});

export function isValidProduct(value: unknown): value is Omit<Product, "id"> {
  if (!value || typeof value !== "object") {
    return false;
  }

  const p = value as Record<string, unknown>;

  return (
    typeof p.name === "string" &&
    p.name.trim().length > 0 &&
    typeof p.price === "number" &&
    Number.isFinite(p.price) &&
    p.price >= 0 &&
    typeof p.image === "string" &&
    p.image.trim().length > 0 &&
    typeof p.category === "string" &&
    p.category.trim().length > 0 &&
    typeof p.stock === "number" &&
    Number.isInteger(p.stock) &&
    p.stock >= 0 &&
    (p.description === undefined || typeof p.description === "string") &&
    (p.originalPrice === undefined ||
      (typeof p.originalPrice === "number" &&
        Number.isFinite(p.originalPrice) &&
        p.originalPrice >= p.price))
  );
}

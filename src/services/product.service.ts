import type { Product } from "@/types/product";

const API_URL = "/api/products";

export async function getProducts(
  signal?: AbortSignal
): Promise<Product[]> {

  const response = await fetch(API_URL, {
    method: "GET",
    cache: "no-store",
    signal
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch products: ${response.status}`
    );
  }

  return response.json();
}

export async function getProductById(
  id: string,
  signal?: AbortSignal
): Promise<Product | null> {

  const response = await fetch(
    `${API_URL}/${encodeURIComponent(id)}`,
    {
      method: "GET",
      cache: "no-store",
      signal
    }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Failed to fetch product: ${response.status}`
    );
  }

  return response.json();
}
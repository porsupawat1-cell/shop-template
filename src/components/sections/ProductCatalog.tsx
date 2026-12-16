"use client";

import { useEffect, useState } from "react";
import ProductList from "@/components/sections/ProductList";
import { getProducts } from "@/services/product.service";

import type { Product } from "@/types/product";

export default function ProductCatalog({
  title = "Featured Products",
}: {
  title?: string;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const data = await getProducts(controller.signal);
        setProducts(data);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : "Something went wrong");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <section id="products" className="p-12 text-center">
        Loading products...
      </section>
    );
  }

  if (error) {
    return (
      <section id="products" className="p-12 text-center text-red-500">
        {error}
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section id="products" className="p-12 text-center">
        No products found.
      </section>
    );
  }

  return <ProductList title={title} products={products} />;
}

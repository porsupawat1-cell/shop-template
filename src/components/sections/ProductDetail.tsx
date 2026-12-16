"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  ShoppingCart
} from "lucide-react";

import QuantitySelector
  from "@/components/ui/QuantitySelector";

import { getProductById }
  from "@/services/product.service";

import type { Product } from "@/types/product";

export default function ProductDetail({
  id
}: {
  id: string;
}) {

  const [product, setProduct] =
    useState<Product | null>(null);

  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 1. Fetch Product
  useEffect(() => {

    const controller = new AbortController();

    async function loadProduct() {
      try {
        const data = await getProductById(
          id,
          controller.signal
        );

        if (controller.signal.aborted) return;

        setProduct(data);
        setQuantity(data && data.stock > 0 ? 1 : 0);

      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong"
          );
        }

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => controller.abort();

  }, [id]);

  // 2. Loading State
  if (loading) {
    return (
      <div className="p-12 text-center">
        Loading product...
      </div>
    );
  }

  // 3. Error State
  if (error) {
    return (
      <div className="p-12 text-center text-red-500">
        {error}
      </div>
    );
  }

  // 4. Product Not Found
  if (!product) {
    return (
      <div className="p-12 text-center">
        <h1 className="text-2xl font-bold">
          Product not found
        </h1>

        <Link
          href="/#products"
          className="mt-4 inline-block underline"
        >
          Back to products
        </Link>
      </div>
    );
  }

  // 5. Calculate Price
  const total = product.price * quantity;

  const originalPrice = product.originalPrice ?? 0;

  const discount = originalPrice > product.price
    ? Math.round(
        (1 - product.price / originalPrice) * 100
      )
    : 0;

  // 6. Product UI
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">

      {/* Back Button */}
      <Link
        href="/#products"
        className="mb-8 inline-flex items-center gap-2"
      >
        <ArrowLeft size={18} />
        Back to products
      </Link>

      <div className="grid gap-10 md:grid-cols-2">

        {/* Product Image */}
        <div className="relative aspect-square
                        overflow-hidden rounded-2xl
                        bg-neutral-100">

          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />

          {discount > 0 && (
            <span className="absolute left-4 top-4
                             rounded bg-red-500
                             px-3 py-1 text-white">
              -{discount}%
            </span>
          )}

        </div>

        {/* Product Information */}
        <div className="flex flex-col gap-5">

          <p className="text-sm text-neutral-500">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold
                         md:text-4xl">
            {product.name}
          </h1>

          {/* Price */}
          <div className="flex items-center gap-4">

            <span
              style={{ color: "var(--store-primary)" }}
              className="text-3xl font-bold"
            >
              ฿{product.price.toLocaleString("th-TH")}
            </span>

            {discount > 0 && (
              <span className="text-neutral-400
                               line-through">
                ฿{originalPrice.toLocaleString("th-TH")}
              </span>
            )}

          </div>

          <p className="leading-relaxed">
            {product.description
              || "No description available."}
          </p>

          {/* Stock */}
          <p className={
            product.stock > 0
              ? "text-green-600"
              : "text-red-500"
          }>
            {product.stock > 0
              ? `In stock: ${product.stock}`
              : "Out of stock"}
          </p>

          {/* Quantity */}
          <div>
            <p className="mb-2 font-medium">
              Quantity
            </p>

            <QuantitySelector
              quantity={quantity}
              max={product.stock}
              onChange={setQuantity}
            />
          </div>

          {/* Total Price */}
          <div className="flex items-center
                          justify-between border-t pt-5">
            <span>Total price</span>

            <span className="text-2xl font-bold">
              ฿{total.toLocaleString("th-TH")}
            </span>
          </div>

          {/* Cart Button */}
          <button
            type="button"
            disabled
            title="Cart feature coming in Lesson 07"
            style={{
              backgroundColor: "var(--store-primary)"
            }}
            className="flex w-full items-center
                       justify-center gap-2 rounded-lg
                       py-4 font-medium text-white
                       disabled:cursor-not-allowed
                       disabled:opacity-60"
          >
            <ShoppingCart size={20} />

            {product.stock > 0
              ? "Add to Cart"
              : "Out of stock"}
          </button>

        </div>
      </div>
    </section>
  );
}
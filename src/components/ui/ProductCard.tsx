import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { Product } from "@/types/product";
import Link from "next/link";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  console.log("Product:", product);
  const originalPrice = product.originalPrice ?? 0;

  const discount =
    originalPrice > product.price
      ? Math.round((1 - product.price / originalPrice) * 100)
      : 0;

  return (
    <article
      className="group overflow-hidden rounded-xl
                        border bg-white transition
                        hover:shadow-lg"
    >
      {/* Product Image */}
      <div
        className="relative aspect-square
                      overflow-hidden bg-neutral-100"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 33vw,
                 (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform
                     duration-300 group-hover:scale-105"
        />

        {discount > 0 && (
          <span
            className="absolute left-3 top-3
                           rounded bg-red-500 px-3
                           py-1 text-sm text-white"
          >
            -{discount}%
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="p-4">
        <p className="text-sm text-neutral-500">{product.category}</p>

        <h3 className="mt-1 text-lg font-semibold">
          <Link href={`/products/${product.id}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>

        <div
          className="mt-3 flex flex-wrap
                        items-center gap-3"
        >
          <span className="text-xl font-bold">
            ฿{product.price.toLocaleString("th-TH")}
          </span>

          {discount > 0 && (
            <span
              className="text-sm text-neutral-400
                             line-through"
            >
              ฿{originalPrice.toLocaleString("th-TH")}
            </span>
          )}
        </div>

        <p className="mt-2 text-sm text-neutral-500">
          {product.stock > 0 ? `In stock: ${product.stock}` : "Out of stock"}
        </p>
        <Link
          href={`/products/${product.id}`}
          style={{
            borderColor: "var(--store-primary)",
            color: "var(--store-primary)",
          }}
          className="mt-4 block w-full rounded-lg
             border py-3 text-center
             font-medium hover:bg-neutral-50"
        >
          View Details
        </Link>
        <button
          disabled
          title="Cart feature coming in Lesson 07"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--store-primary)] py-3 text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </article>
  );
}

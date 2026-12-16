import ProductCard from "@/components/ui/ProductCard";
import { Product } from "@/types/product";

type ProductListProps = {
  products: Product[];
  title?: string;
};

export default function ProductList({
  products,
  title = "Featured Products"
}: ProductListProps) {
  return (
    <section
      id="products"
      className="mx-auto max-w-7xl px-6 py-12"
    >
      <h2 className="mb-8 text-3xl font-bold">
        {title}
      </h2>

      <div className="grid grid-cols-1 gap-6
                      sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}
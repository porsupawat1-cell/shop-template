import { Headphones, Shirt, Watch, Armchair } from "lucide-react";

const categories = [
  { name: "Electronics", icon: Headphones },
  { name: "Fashion", icon: Shirt },
  { name: "Lifestyle", icon: Watch },
  { name: "Home", icon: Armchair },
];

export default function CategoryList({
  title = "Shop by Category",
}: {
  title?: string;
}) {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-6 py-12">
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>

      <div
        className="grid grid-cols-2 gap-4
                      md:grid-cols-4"
      >
        {categories.map(({ name, icon: Icon }) => (
          <div
            key={name}
            className="flex flex-col items-center
                       gap-3 rounded-xl bg-neutral-100
                       p-8"
          >
            <Icon size={32} />
            <span className="font-medium">{name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

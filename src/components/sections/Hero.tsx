import Image from "next/image";

type HeroProps = {
  title: string;
  description: string;
  image: string;
};

export default function Hero({ title, description, image }: HeroProps) {
  return (
    <section className="bg-[var(--store-hero)]">
      <div
        className="mx-auto grid max-w-7xl
                      items-center gap-10 px-6 py-12
                      md:grid-cols-2 md:py-20"
      >
        <div>
          <span className="text-sm tracking-widest">NEW COLLECTION</span>

          <h1
            className="mt-4 text-4xl font-bold
                         md:text-6xl"
          >
            {title}
          </h1>

          <p className="mt-5 text-neutral-600">{description}</p>

          <a
            href="#products"
            className="mt-8 inline-block rounded-lg bg-[var(--store-primary)] px-8 py-3 text-white hover:opacity-90"
          >
            Shop Now
          </a>
        </div>

        <div
          className="relative aspect-square
                        overflow-hidden rounded-2xl"
        >
          <Image
            src={image}
            alt="New collection"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            preload
          />
        </div>
      </div>
    </section>
  );
}

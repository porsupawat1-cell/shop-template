import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphone",
    price: 1290,
    originalPrice: 1590,
    image: "/images/headphone.jpg",
    category: "Electronics",
    stock: 15,
    description: "Premium wireless sound for everyday listening."
  },
  {
    id: 2,
    name: "Classic Watch",
    price: 1590,
    image: "/images/watch.jpg",
    category: "Lifestyle",
    stock: 10,
    description: "Minimalist watch with a timeless design."
  },
  {
    id: 3,
    name: "Everyday Bag",
    price: 890,
    originalPrice: 1290,
    image: "/images/bag.jpg",
    category: "Fashion",
    stock: 20,
    description: "Lightweight and comfortable bag for daily use."
  }
];
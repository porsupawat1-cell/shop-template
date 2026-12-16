import { NextResponse } from "next/server";
import { productStore, isValidProduct } from "@/lib/product-store";

import type { Product } from "@/types/product";

// GET - อ่านสินค้าทั้งหมด
export async function GET() {
  return NextResponse.json(productStore.items);
}

// POST - เพิ่มสินค้า
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);

  if (!isValidProduct(body)) {
    return NextResponse.json(
      { message: "Invalid product data" },
      { status: 400 },
    );
  }

  const newProduct: Product = {
    id: productStore.nextId++,
    name: body.name,
    price: body.price,
    originalPrice: body.originalPrice,
    image: body.image,
    category: body.category,
    stock: body.stock,
    description: body.description,
  };

  productStore.items.push(newProduct);

  return NextResponse.json(newProduct, {
    status: 201,
  });
}

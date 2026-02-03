"use client";

import Link from "next/link";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="border p-4">
      <Image src={product.image} width={160} height={160} className="mx-auto" alt={product.title} />
      <h2>{product.title}</h2>
      <p>₹ {product.price}</p>

      <div className="flex gap-2 mt-2">
        <Link href={`/product/${product.id}`}>
          <button className="bg-blue-500 text-white px-3 py-1">
            View
          </button>
        </Link>

        <button
          onClick={() => addToCart(product)}
          className="bg-green-500 text-white px-3 py-1"
        >
          Add
        </button>
      </div>
    </div>
  );
}

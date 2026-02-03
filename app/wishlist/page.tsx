"use client";

import { useWishlist } from "@/context/WishlistContext";
import Link from "next/link";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } =
    useWishlist();

  if (wishlist.length === 0)
    return (
      <div className="p-6 text-center">
        <h2>No items in wishlist ❤️</h2>
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">
        Your Wishlist
      </h1>

      {wishlist.map((item) => (
        <div
          key={item.id}
          className="flex justify-between border p-3 mb-3"
        >
          <Link href={`/product/${item.id}`}>
            {item.title}
          </Link>

          <button
            onClick={() =>
              removeFromWishlist(item.id)
            }
            className="text-red-500"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

"use client";

import { useWishlist } from "@/context/WishlistContext";
import Link from "next/link";
import Image from "next/image";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();

  if (wishlist.length === 0)
    return (
      <div className="p-12 text-center">
        <h2 className="text-3xl font-bold mb-2">
          {/* Your wishlist is empty 💔 */}
          Nothing here yet… but something awesome is waiting 👀
        </h2>
        <p className="text-gray-500">
          Start exploring and build your wishlist!
        </p>
        <Link href="/">
          <button className="
            mt-6 px-6 py-3 rounded-xl 
            bg-gradient-to-r from-pink-500 to-orange-400 
            text-white text-lg
          ">
            Explore Products
          </button>
        </Link>
      </div>
    );

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        ❤️ Your Wishlist
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {wishlist.map((item) => (
          <div
            key={item.id}
            className="
              bg-white rounded-2xl shadow-md 
              hover:shadow-xl transition 
              transform hover:-translate-y-1
              p-4 relative
            "
          >
            {/* REMOVE ICON */}
            <button
              onClick={() => removeFromWishlist(item.id)}
              className="
                absolute top-3 right-3 
                text-red-500 text-xl
                hover:scale-110 transition
              "
            >
              ✖
            </button>

            {/* IMAGE */}
            <div className="flex justify-center">
              <Image
                src={item.image}
                alt={item.title}
                width={150}
                height={150}
                className="object-contain h-40"
              />
            </div>

            {/* CONTENT */}
            <h2 className="font-semibold mt-3 line-clamp-2">
              {item.title}
            </h2>

            <p className="text-indigo-600 font-bold mt-1">
              ₹ {item.price}
            </p>

            <Link href={`/product/${item.id}`}>
              <button className="
                mt-3 w-full py-2 rounded-xl
                bg-indigo-600 text-white
                hover:bg-indigo-700
              ">
                View Product
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

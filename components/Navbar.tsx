"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useTheme } from "@/context/ThemeContext";
import { UserButton, SignInButton, useUser } from "@clerk/nextjs";

export default function Navbar() {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { dark, toggleTheme } = useTheme();
  const { isSignedIn } = useUser();

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    // <nav className="flex items-center justify-between p-4 bg-black text-white dark:bg-gray-900">
      <nav className= "flex items-center justify-between px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600  text-white shadow-lg">
      <div className="flex gap-6 items-center">
        <Link href="/" className="font-bold text-lg">
          ShopSmart
        </Link>

        <Link href="/cart">
          Cart ({totalItems})
        </Link>

        <Link href="/wishlist">
          Wishlist ({wishlist.length})
        </Link>

        <Link href="/orders">Orders</Link>

        <Link href="/admin">Admin</Link>
      </div>

      <div className="flex items-center gap-4">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          className="text-xl"
          title="Toggle theme"
        >
          {dark ? "☀️" : "🌙"}
        </button>

        {/* Auth */}
        {isSignedIn ? (
          <UserButton afterSignOutUrl="/" />
        ) : (
          <SignInButton mode="modal">
            <button className="bg-white text-indigo-600 px-4 py-1 rounded-full font-semibold">
              Login
            </button>
          </SignInButton>
        )}
      </div>
    </nav>
  );
}

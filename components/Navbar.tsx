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
    <nav className="flex items-center justify-between p-4 bg-black text-white dark:bg-gray-900">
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
            <button className="border px-3 py-1">
              Login
            </button>
          </SignInButton>
        )}
      </div>
    </nav>
  );
}

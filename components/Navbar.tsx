"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    // <nav className="flex justify-between p-4 bg-black text-white">
    //   <Link href="/">ShopSmart</Link>
    //   <Link href="/cart">Cart ({totalItems})</Link>
    // </nav>
    <nav className="flex gap-6 p-4 bg-black text-white">
  <Link href="/">ShopSmart</Link>
  <Link href="/cart">Cart ({totalItems})</Link>
  <Link href="/orders">Orders</Link>
</nav>

  );
}

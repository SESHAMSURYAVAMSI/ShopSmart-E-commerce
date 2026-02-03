"use client";

import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Cart() {
  const { cart, increase, decrease, remove } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  if (cart.length === 0)
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl">Your cart is empty 😢</h2>
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">Your Cart</h1>

      {cart.map((item) => (
        <motion.div
          key={item.product.id}
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex justify-between items-center border p-3 mb-3"
        >
          <div>
            <h2>{item.product.title}</h2>
            <p>₹ {item.product.price}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={item.quantity === 1}
              onClick={() => decrease(item.product.id)}
              className="px-2 bg-gray-300 disabled:opacity-50"
            >
              -
            </button>

            <span>{item.quantity}</span>

            <button
              onClick={() => increase(item.product.id)}
              className="px-2 bg-gray-300"
            >
              +
            </button>

            <button
              onClick={() => remove(item.product.id)}
              className="ml-4 text-red-500"
            >
              Remove
            </button>
          </div>
        </motion.div>
      ))}

      <h2 className="font-bold text-lg mt-4">
        Total: ₹ {total.toFixed(2)}
      </h2>

      <Link href="/checkout">
        <button className="mt-4 bg-green-600 text-white px-6 py-2">
          Proceed to Checkout
        </button>
      </Link>
    </div>
  );
}

"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";


export default function Cart() {
  const { cart, increase, decrease, remove } = useCart();

  const total = cart.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

  if (cart.length === 0)
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl">Your cart is empty 😢</h2>
        <p className="text-gray-500 mt-2">
          Add some products to continue shopping
        </p>
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">Your Cart</h1>

      {cart.map((item) => (
        <div
          key={item.product.id}
          className="flex justify-between items-center border p-3 mb-3"
        >
          <div>
            <h2>{item.product.title}</h2>
            <p>₹ {item.product.price}</p>
            <p className="text-sm text-gray-600">
              Subtotal: ₹{" "}
              {(item.product.price * item.quantity).toFixed(2)}
            </p>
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
        </div>
      ))}

      <h2 className="font-bold text-lg mt-4">
        Total: ₹ {total.toFixed(2)}
      </h2>

      {/* <button className="mt-4 bg-green-600 text-white px-6 py-2">
        Proceed to Checkout
      </button> */}
      <Link href="/checkout">
  <button className="mt-4 bg-green-600 text-white px-6 py-2">
    Proceed to Checkout
  </button>
</Link>

    </div>
  );
}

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
      <div className="p-12 text-center">
        <h2 className="text-2xl font-bold">Your cart is empty 😢</h2>
        <p className="text-gray-500 mt-2">
          Start shopping to add items
        </p>
      </div>
    );

  return (
    <div className="p-8 grid grid-cols-3 gap-8">
      {/* LEFT - ITEMS */}
      <div className="col-span-2">
        <h1 className="text-3xl font-bold mb-6">
          Your Cart 🛒
        </h1>

        {cart.map((item) => (
          <motion.div
            key={item.product.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="
              bg-white rounded-2xl shadow-md 
              hover:shadow-xl transition 
              p-5 mb-4 flex justify-between items-center
            "
          >
            <div className="flex items-center gap-4">
              <img
                src={item.product.image}
                className="h-20 w-20 object-contain bg-gray-50 rounded-xl p-2"
              />

              <div>
                <h2 className="font-semibold">
                  {item.product.title}
                </h2>
                <p className="text-sm text-gray-500">
                  ₹ {item.product.price}
                </p>
                <p className="text-sm text-indigo-600 font-semibold">
                  Subtotal: ₹{" "}
                  {(
                    item.product.price *
                    item.quantity
                  ).toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                disabled={item.quantity === 1}
                onClick={() =>
                  decrease(item.product.id)
                }
                className="
                  w-8 h-8 rounded-full 
                  bg-gray-200 hover:bg-gray-300 
                  disabled:opacity-40
                "
              >
                -
              </button>

              <span className="font-semibold">
                {item.quantity}
              </span>

              <button
                onClick={() =>
                  increase(item.product.id)
                }
                className="
                  w-8 h-8 rounded-full 
                  bg-gray-200 hover:bg-gray-300
                "
              >
                +
              </button>

              <button
                onClick={() =>
                  remove(item.product.id)
                }
                className="
                  ml-3 text-red-500 
                  hover:text-red-700 font-medium
                "
              >
                Remove
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* RIGHT - SUMMARY */}
      <div className="
        bg-white rounded-2xl shadow-lg 
        p-6 h-fit sticky top-8
      ">
        <h2 className="text-xl font-bold mb-4">
          Order Summary
        </h2>

        <div className="flex justify-between mb-2">
          <span>Items</span>
          <span>{cart.length}</span>
        </div>

        <div className="flex justify-between mb-4">
          <span>Total</span>
          <span className="font-bold text-indigo-600">
            ₹ {total.toFixed(2)}
          </span>
        </div>

        <Link href="/checkout">
          <button className="
            w-full bg-gradient-to-r 
            from-indigo-600 to-purple-600 
            text-white py-3 rounded-xl 
            text-lg hover:opacity-90
          ">
            Proceed to Checkout
          </button>
        </Link>
      </div>
    </div>
  );
}

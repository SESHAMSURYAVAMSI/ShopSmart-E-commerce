"use client";

import { useCart } from "@/context/CartContext";
import { useOrders } from "@/context/OrderContext";
import { useState } from "react";
import { useUser } from "@clerk/nextjs";

export default function Checkout() {
  const { addOrder } = useOrders();
  const { cart, clearCart } = useCart();
  const { user, isSignedIn } = useUser();

  const [name, setName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.primaryEmailAddress?.emailAddress || "");
  const [address, setAddress] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  // Block if not logged in
  if (!isSignedIn) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold text-red-500">
          Please login to checkout 🔐
        </h2>
      </div>
    );
  }

  // Success screen
  if (success)
    return (
      <div className="p-10 text-center">
        <div className="bg-green-100 p-8 rounded-2xl shadow-lg inline-block">
          <h1 className="text-3xl font-bold text-green-700">
            Order Placed 🎉
          </h1>
          <p className="mt-2 text-gray-700">
            Thank you <b>{name}</b>, your order is confirmed.
          </p>
        </div>
      </div>
    );

  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-8">

      {/* LEFT - FORM */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-indigo-600">
          Shipping Details
        </h2>

        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded-lg p-3 w-full mb-3 focus:ring-2 focus:ring-indigo-500"
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border rounded-lg p-3 w-full mb-3 focus:ring-2 focus:ring-indigo-500"
        />

        <textarea
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="border rounded-lg p-3 w-full mb-3 focus:ring-2 focus:ring-indigo-500"
        />

        {error && (
          <p className="text-red-500 mb-2">{error}</p>
        )}

        <button
          disabled={!name || !email || !address || loading}
          onClick={async () => {
            try {
              setLoading(true);
              setError("");

              const orderData = {
                userId: user?.id,
                items: cart,
                total,
                date: new Date().toISOString(),
                address,
              };

              const res = await fetch("/api/orders", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(orderData),
              });

              if (!res.ok) {
                throw new Error("Failed to place order");
              }

              clearCart();
              setSuccess(true);
            } catch (err: any) {
              setError(err.message);
            } finally {
              setLoading(false);
            }
          }}
          className="
            w-full bg-gradient-to-r from-indigo-600 to-purple-600 
            text-white py-3 rounded-xl text-lg 
            hover:opacity-90 transition
            disabled:opacity-50
          "
        >
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </div>

      {/* RIGHT - SUMMARY */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-indigo-600">
          Order Summary
        </h2>

        {cart.map((item) => (
          <div
            key={item.product.id}
            className="flex justify-between mb-3 border-b pb-2"
          >
            <span className="text-gray-700">
              {item.product.title} x {item.quantity}
            </span>
            <span className="font-semibold">
              ₹ {(item.product.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}

        <hr className="my-4" />

        <h3 className="text-2xl font-bold text-green-600">
          Total: ₹ {total.toFixed(2)}
        </h3>
      </div>
    </div>
  );
}

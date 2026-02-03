"use client";

import { useCart } from "@/context/CartContext";
import { useOrders } from "@/context/OrderContext";
import { useState } from "react";
import { v4 as uuid } from "uuid";
import { useUser } from "@clerk/nextjs";


export default function Checkout() {
  // const { cart } = useCart();
  const { addOrder } = useOrders();
const { cart, clearCart } = useCart();
const { user } = useUser();



  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [success, setSuccess] = useState(false);

  const total = cart.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

  if (success)
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl">Order Placed 🎉</h1>
        <p className="mt-2">
          Thank you {name}, your order is confirmed.
        </p>
      </div>
    );

  return (
    <div className="p-6 grid grid-cols-2 gap-6">
      {/* LEFT - FORM */}
      <div>
        <h2 className="text-xl mb-4">Shipping Details</h2>

        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full mb-3"
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full mb-3"
        />

        <textarea
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="border p-2 w-full mb-3"
        />
{/* 
        <button
          disabled={!name || !email || !address}
          onClick={() => setSuccess(true)}
          className="bg-green-600 text-white px-6 py-2 disabled:opacity-50"
        >
          Place Order
        </button> */}

        {/* <button
  disabled={!name || !email || !address}
  onClick={() => {
    const newOrder = {
      id: uuid(),
      items: cart,
      total,
      date: new Date().toLocaleString(),
      name,
      address,
    };

    addOrder(newOrder);
    clearCart();
    setSuccess(true);
  }}
  className="bg-green-600 text-white px-6 py-2 disabled:opacity-50"
>
  Place Order
</button> */}

<button
  disabled={!name || !email || !address}
  onClick={async () => {
    const orderData = {
      userId: user?.id,
      items: cart,
      total,
      date: new Date().toISOString(),
      address,
    };

    await fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    });

    clearCart();
    setSuccess(true);
  }}
  className="bg-green-600 text-white px-6 py-2 disabled:opacity-50"
>
  Place Order
</button>


      </div>

      {/* RIGHT - SUMMARY */}
      <div>
        <h2 className="text-xl mb-4">Order Summary</h2>

        {cart.map((item) => (
          <div
            key={item.product.id}
            className="flex justify-between mb-2"
          >
            <span>
              {item.product.title} x {item.quantity}
            </span>
            <span>
              ₹{" "}
              {(
                item.product.price * item.quantity
              ).toFixed(2)}
            </span>
          </div>
        ))}

        <hr className="my-4" />

        <h3 className="font-bold">
          Total: ₹ {total.toFixed(2)}
        </h3>
      </div>
    </div>
  );
}

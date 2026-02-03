"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";

export default function Orders() {
  const { user } = useUser();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => {
        const myOrders = data.filter(
          (o: any) => o.userId === user.id
        );
        setOrders(myOrders);
      });
  }, [user]);

  if (!user)
    return <p className="p-6">Please login</p>;

  if (orders.length === 0)
    return (
      <div className="p-6 text-center">
        <h2>No orders yet 📦</h2>
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">
        Your Orders
      </h1>

      {orders.map((order) => (
        <div
          key={order._id}
          className="border p-4 mb-4"
        >
          <p>
            <b>Date:</b>{" "}
            {new Date(order.date).toLocaleString()}
          </p>
          <p>
            <b>Total:</b> ₹{" "}
            {order.total.toFixed(2)}
          </p>

          <div className="mt-2">
            {order.items.map((item: any) => (
              <p key={item.product.id}>
                {item.product.title} x{" "}
                {item.quantity}
              </p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

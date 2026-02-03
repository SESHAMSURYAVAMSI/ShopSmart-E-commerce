"use client";

import { useOrders } from "@/context/OrderContext";

export default function Orders() {
  const { orders } = useOrders();

  if (orders.length === 0)
    return (
      <div className="p-6 text-center">
        <h2>No orders yet 📦</h2>
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">Your Orders</h1>

      {orders.map((order) => (
        <div
          key={order.id}
          className="border p-4 mb-4"
        >
          <p>
            <b>Date:</b> {order.date}
          </p>
          <p>
            <b>Total:</b> ₹ {order.total.toFixed(2)}
          </p>

          <div className="mt-2">
            {order.items.map((item) => (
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

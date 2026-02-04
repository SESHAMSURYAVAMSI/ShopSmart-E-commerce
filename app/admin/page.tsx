"use client";

import { useEffect, useState } from "react";
import { Product } from "@/types/product";

export default function Admin() {
  const [products, setProducts] = useState<Product[]>([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  const addProduct = () => {
    if (!title || !price) return;

    const newProduct: Product = {
      id: Date.now(),
      title,
      price: Number(price),
      description: "Custom product",
      image: "https://via.placeholder.com/150",
      category: "custom",
    };

    setProducts([newProduct, ...products]);
    setTitle("");
    setPrice("");
  };

  const deleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const saveEdit = () => {
    if (!editingProduct) return;

    setProducts(
      products.map((p) =>
        p.id === editingProduct.id ? editingProduct : p
      )
    );
    setEditingProduct(null);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-indigo-600">
          Admin Dashboard
        </h1>
        <p className="text-gray-500">
          Manage your products
        </p>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-gray-500">Total Products</h2>
          <p className="text-3xl font-bold">
            {products.length}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-gray-500">Categories</h2>
          <p className="text-3xl font-bold">
            {new Set(products.map((p) => p.category)).size}
          </p>
        </div>

        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl shadow p-6">
          <h2>Total Value</h2>
          <p className="text-3xl font-bold">
            ₹{" "}
            {products
              .reduce((s, p) => s + p.price, 0)
              .toFixed(0)}
          </p>
        </div>
      </div>

      {/* ADD PRODUCT */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8">
        <h2 className="text-xl font-bold mb-4">
          Add New Product
        </h2>

        <div className="flex gap-4">
          <input
            placeholder="Product title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border rounded-lg p-3 w-40 focus:ring-2 focus:ring-indigo-500"
          />

          <button
            onClick={addProduct}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-lg"
          >
            Add
          </button>
        </div>
      </div>

      {/* PRODUCT TABLE */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Price</th>
              <th className="p-4">Category</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr
                key={p.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-4 font-medium">
                  {p.title}
                </td>
                <td className="p-4">
                  ₹ {p.price}
                </td>
                <td className="p-4 capitalize">
                  {p.category}
                </td>
                <td className="p-4">
                  <div className="flex gap-3">
                    <button
                      onClick={() =>
                        setEditingProduct(p)
                      }
                      className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full hover:bg-indigo-200 transition"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        deleteProduct(p.id)
                      }
                      className="bg-red-100 text-red-600 px-4 py-1 rounded-full hover:bg-red-200 transition"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* EDIT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-96">
            <h2 className="text-xl font-bold mb-4">
              Edit Product
            </h2>

            <input
              value={editingProduct.title}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  title: e.target.value,
                })
              }
              className="border rounded-lg p-3 w-full mb-3"
            />

            <input
              type="number"
              value={editingProduct.price}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  price: Number(e.target.value),
                })
              }
              className="border rounded-lg p-3 w-full mb-3"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() =>
                  setEditingProduct(null)
                }
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={saveEdit}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

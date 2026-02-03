"use client";

import { useEffect, useState } from "react";
import { Product } from "@/types/product";
import { useUser } from "@clerk/nextjs";


export default function Admin() {
  const [products, setProducts] = useState<Product[]>([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  const addProduct = () => {
    const newProduct: Product = {
      id: Date.now(),
      title,
      price: Number(price),
      description: "Custom product",
      image:
        "https://via.placeholder.com/150",
      category: "custom",
    };

    setProducts([newProduct, ...products]);
    setTitle("");
    setPrice("");
  };

  const deleteProduct = (id: number) => {
    setProducts(
      products.filter((p) => p.id !== id)
    );
  };

  //Signedin check
  const { isSignedIn } = useUser();

if (!isSignedIn) {
  return (
    <div className="p-6 text-center">
      <h2>Access denied 🚫</h2>
      <p>Please login as admin</p>
    </div>
  );
}


  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">
        Admin Panel
      </h1>

      {/* ADD PRODUCT */}
      <div className="border p-4 mb-6">
        <h2 className="font-bold mb-2">
          Add Product
        </h2>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="border p-2 mr-2"
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
          className="border p-2 mr-2"
        />

        <button
          onClick={addProduct}
          className="bg-green-600 text-white px-4 py-2"
        >
          Add
        </button>
      </div>

      {/* PRODUCT LIST */}
      <h2 className="text-xl mb-2">
        All Products
      </h2>

      {products.map((p) => (
        <div
          key={p.id}
          className="flex justify-between border p-2 mb-2"
        >
          <span>
            {p.title} – ₹ {p.price}
          </span>

          <button
            onClick={() =>
              deleteProduct(p.id)
            }
            className="text-red-500"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

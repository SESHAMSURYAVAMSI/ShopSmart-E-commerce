"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import Toast from "@/components/Toast";
import { useWishlist } from "@/context/WishlistContext";
import { useRecent } from "@/context/RecentContext";



export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();
  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(false);
  const { addToWishlist } = useWishlist();
  const { addRecent } = useRecent();



  useEffect(() => {
    if (!id) return;

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
  setProduct(data);
  addRecent(data);
});

  }, [id]);

  if (!product) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <div className="w-full flex justify-center mb-6">
      <img src={product.image} className="h-60" />
      </div>
      <h1 className="text-2xl">{product.title}</h1>
      <p>{product.description}</p>
      <p className="font-bold">₹ {product.price}</p>

      <button
        disabled={loading}
        onClick={() => {
          setLoading(true);
          addToCart(product);
          setShowToast(true);

          setTimeout(() => {
            setShowToast(false);
            setLoading(false);
          }, 1000);
        }}
        className={`px-4 py-2 mt-4 text-white ${
          loading ? "bg-gray-400" : "bg-green-500"
        }`}
      >
        {loading ? "Added!" : "Add to Cart"}
      </button>
      <button
  onClick={() => addToWishlist(product)}
  className="ml-4 px-4 py-2 border"
>
  ❤️ Add to Wishlist
</button>


      {showToast && <Toast message="Added to cart 🛒" />}
    </div>
  );
}

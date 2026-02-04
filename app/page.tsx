"use client";

import { useEffect, useState } from "react";
import { getProducts, getCategories } from "@/lib/api";
import { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import FilterBar from "@/components/FilterBar";
import { motion } from "framer-motion";
import { useRecent } from "@/context/RecentContext";
import Link from "next/link";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const { recent } = useRecent();

  useEffect(() => {
    getProducts().then(setProducts);
    getCategories().then(setCategories);
  }, []);

  let filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (category)
    filtered = filtered.filter((p) => p.category === category);

  if (sort === "low")
    filtered = [...filtered].sort((a, b) => a.price - b.price);

  if (sort === "high")
    filtered = [...filtered].sort((a, b) => b.price - a.price);

  return (
    <main className="p-6 bg-gray-50 min-h-screen">

      {/* 🌈 HERO SECTION */}
      <div className="
        mb-6 p-10 rounded-2xl text-white
        bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500
        shadow-lg
      ">
        <h1 className="text-4xl font-bold">ShopSmart</h1>
        <p className="text-lg mt-2">
          Discover amazing products at unbeatable prices
        </p>
      </div>

      {/* 🔍 FILTER BAR */}
      {/* <div className="bg-white rounded-xl shadow p-4 mb-8">
        <FilterBar
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
          categories={categories}
        />
      </div> */}

      <div className="relative mb-8">
  {/* Glow layer */}
  <div
    className="
      absolute -inset-1 rounded-2xl
      bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
      blur opacity-30
    "
  />

  {/* Actual card */}
  <div className="relative">
    <FilterBar
      search={search}
      setSearch={setSearch}
      category={category}
      setCategory={setCategory}
      sort={sort}
      setSort={setSort}
      categories={categories}
    />
  </div>
</div>


      {/* 👀 RECENTLY VIEWED */}
      {recent.length > 0 && (
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Recently Viewed
          </h2>

          <div className="flex gap-4 overflow-x-auto pb-2">
            {recent.map((p) => (
              <Link key={p.id} href={`/product/${p.id}`}>
                <div className="
                  min-w-[220px] bg-white rounded-xl shadow
                  p-4 cursor-pointer
                  hover:shadow-xl hover:-translate-y-1
                  transition
                ">
                  <p className="text-sm font-semibold line-clamp-2">
                    {p.title}
                  </p>
                  <p className="text-indigo-600 font-bold mt-2">
                    ₹ {p.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 🛍️ PRODUCTS GRID */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.08 },
          },
        }}
        className="
          grid gap-6
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
        "
      >
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </motion.div>
    </main>
  );
}

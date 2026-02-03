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
    <main className="p-6">
      <FilterBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        categories={categories}
      />

      {/* 🔹 Recently Viewed Section */}
      {recent.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl mb-2">Recently Viewed</h2>
          <div className="flex gap-4 overflow-x-auto">
            {recent.map((p) => (
              <Link key={p.id} href={`/product/${p.id}`}>
                {/* <div className="border p-2 min-w-[200px] cursor-pointer hover:shadow"> */}
                <div className="border p-2 min-w-[200px] cursor-pointer hover:shadow transition">
                  <p className="text-sm font-medium line-clamp-2">
                    {p.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 🔹 Products Grid */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
        className="grid grid-cols-4 gap-4"
      >
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </motion.div>
    </main>
  );
}

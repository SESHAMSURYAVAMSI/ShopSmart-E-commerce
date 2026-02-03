"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Product } from "@/types/product";

type RecentContextType = {
  recent: Product[];
  addRecent: (product: Product) => void;
};

const RecentContext = createContext<RecentContextType | null>(null);

export function RecentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [recent, setRecent] = useState<Product[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("recent");
    if (stored) setRecent(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("recent", JSON.stringify(recent));
  }, [recent]);

  const addRecent = (product: Product) => {
    const filtered = recent.filter(
      (p) => p.id !== product.id
    );
    const updated = [product, ...filtered].slice(0, 5);
    setRecent(updated);
  };

  return (
    <RecentContext.Provider value={{ recent, addRecent }}>
      {children}
    </RecentContext.Provider>
  );
}

export const useRecent = () => useContext(RecentContext)!;

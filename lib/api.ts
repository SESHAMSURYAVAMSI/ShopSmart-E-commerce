import { Product } from "@/types/product";

export async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://fakestoreapi.com/products");
  return res.json();
}

export async function getCategories(): Promise<string[]> {
  const res = await fetch(
    "https://fakestoreapi.com/products/categories"
  );
  return res.json();
}


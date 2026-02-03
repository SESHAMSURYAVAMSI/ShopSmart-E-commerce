import { Product } from "./product";

export type OrderItem = {
  product: Product;
  quantity: number;
};

export type Order = {
  id: string;
  items: OrderItem[];
  total: number;
  date: string;
  name: string;
  address: string;
};

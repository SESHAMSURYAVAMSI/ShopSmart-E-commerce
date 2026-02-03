import "./globals.css";
import Navbar from "@/components/Navbar";
import { CartProvider } from "@/context/CartContext";
import { OrderProvider } from "@/context/OrderContext";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ShopSmart – Modern E-commerce App",
  description:
    "A full-featured e-commerce store built with Next.js and TypeScript",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <OrderProvider>
          <CartProvider>
            <Navbar />
            {children}
          </CartProvider>
        </OrderProvider>
      </body>
    </html>
  );
}

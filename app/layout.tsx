import "./globals.css";
import Navbar from "@/components/Navbar";
import { CartProvider } from "@/context/CartContext";
import { OrderProvider } from "@/context/OrderContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { RecentProvider } from "@/context/RecentContext";
import { ClerkProvider } from "@clerk/nextjs";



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
    <html>
      <body>
        <ClerkProvider>
        <ThemeProvider>
        <OrderProvider>
          <CartProvider>
            <WishlistProvider>
              <RecentProvider>
                <Navbar />
              {children}
            </RecentProvider>
          </WishlistProvider>
        </CartProvider>
      </OrderProvider>
        </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}

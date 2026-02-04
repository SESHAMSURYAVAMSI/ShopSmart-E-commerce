// "use client";

// import Link from "next/link";
// import { Product } from "@/types/product";
// import { useCart } from "@/context/CartContext";
// import Image from "next/image";
// import { motion } from "framer-motion";

// export default function ProductCard({ product }: { product: Product }) {
//   const { addToCart } = useCart();

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 25 }}
//       animate={{ opacity: 1, y: 0 }}
//       whileHover={{ scale: 1.05 }}
//       transition={{ duration: 0.4 }}
//       className="border p-4 rounded-lg shadow hover:shadow-lg"
//     >
//       <Image
//         src={product.image}
//         width={160}
//         height={160}
//         className="mx-auto"
//         alt={product.title}
//       />

//       <h2 className="mt-2 text-sm line-clamp-2">
//         {product.title}
//       </h2>

//       <p className="font-bold mt-1">₹ {product.price}</p>

//       <div className="flex gap-2 mt-3">
//         <Link href={`/product/${product.id}`}>
//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.9 }}
//             className="bg-blue-500 text-white px-3 py-1 rounded"
//           >
//             View
//           </motion.button>
//         </Link>

//         <motion.button
//           whileHover={{ scale: 1.1 }}
//           whileTap={{ scale: 0.9 }}
//           onClick={() => addToCart(product)}
//           className="bg-green-500 text-white px-3 py-1 rounded"
//         >
//           Add
//         </motion.button>
//       </div>
//     </motion.div>
//   );
// }
"use client";

import Link from "next/link";
import { Product } from "@/types/product";
import { motion } from "framer-motion";
import Image from "next/image";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 p-4"
    >
      <Image
        src={product.image}
        alt={product.title}
        width={150}
        height={150}
        className="h-40 mx-auto object-contain mb-3"
      />

      <h2 className="mt-2 text-sm">{product.title}</h2>
      <p className="font-bold">₹ {product.price}</p>

      <Link href={`/product/${product.id}`}>
        <button className="mt-2 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
          View Product
        </button>
      </Link>
    </motion.div>
  );
}

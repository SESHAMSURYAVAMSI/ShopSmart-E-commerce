// "use client";

// import { useCart } from "@/context/CartContext";

// export default function CartItem({ item }: { item: any }) {
//   const { increase, decrease, remove } = useCart();

//   return (
//     <div className="
//       bg-white rounded-xl shadow
//       p-4 mb-4 flex justify-between items-center
//       hover:shadow-lg transition
//     ">
//       <div className="flex items-center gap-4">
//         <img
//           src={item.product.image}
//           className="h-16 w-16 object-contain"
//         />

//         <div>
//           <h2 className="font-semibold line-clamp-2">
//             {item.product.title}
//           </h2>
//           <p className="text-sm text-gray-500">
//             ₹ {item.product.price}
//           </p>
//           <p className="text-indigo-600 font-bold">
//             Subtotal: ₹{" "}
//             {(item.product.price * item.quantity).toFixed(2)}
//           </p>
//         </div>
//       </div>

//       <div className="flex items-center gap-3">
//         <button
//           disabled={item.quantity === 1}
//           onClick={() => decrease(item.product.id)}
//           className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
//         >
//           -
//         </button>

//         <span className="font-semibold">
//           {item.quantity}
//         </span>

//         <button
//           onClick={() => increase(item.product.id)}
//           className="px-3 py-1 bg-gray-200 rounded"
//         >
//           +
//         </button>

//         <button
//           onClick={() => remove(item.product.id)}
//           className="ml-4 text-red-500 font-semibold"
//         >
//           Remove
//         </button>
//       </div>
//     </div>
//   );
// }

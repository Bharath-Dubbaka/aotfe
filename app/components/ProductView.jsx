// components/ProductView.jsx — /product/[id]: zoom-on-hover photo, size picker, add to bag, details, related pieces.
"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Win from "./Win";
import Photo from "./Photo";
import ProductCard from "./ProductCard";
import { useStore } from "../components/StoreContext";
import { PRODUCTS, SIZES } from "../lib/data";

export default function ProductView() {
   const { id } = useParams();
   const p = PRODUCTS.find((x) => String(x.id) === String(id));
   const { add } = useStore();
   const [size, setSize] = useState("M");
   const [origin, setOrigin] = useState("50% 50%");

   if (!p)
      return (
         <section className="desktop flex min-h-[60vh] items-center justify-center p-6">
            <Win title="error.exe">
               <p>We couldn&apos;t find that piece.</p>
               <Link href="/shop" className="btn mt-3">
                  Back to shop
               </Link>
            </Win>
         </section>
      );

   // Zoom follows the cursor: set transform-origin to the mouse position
   const onMove = (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      setOrigin(
         `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`,
      );
   };
   const related = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 3);

   return (
      <>
         <section className="mx-auto grid max-w-5xl gap-10 px-4 py-16 md:grid-cols-2">
            <Win title={p.img.split("/").pop().replace(/-/g, "_")}>
               <div className="group overflow-hidden" onMouseMove={onMove}>
                  <div
                     className="transition-transform duration-300 group-hover:scale-[1.8]"
                     style={{ transformOrigin: origin }}
                  >
                     <Photo src={p.img} alt={p.name} fab={p.fab} />
                  </div>
               </div>
            </Win>
            <div>
               <Link href="/shop" className="text-sm underline">
                  Back to shop
               </Link>
               <h1 className="mt-2 font-display text-5xl">{p.name}</h1>
               <p className="te text-xl">{p.te}</p>
               <p className="mt-3 text-2xl font-bold">
                  ₹{p.price.toLocaleString("en-IN")}
               </p>
               <p className="mt-3">{p.desc}</p>

               <p className="mt-6 font-bold">Size</p>
               <div
                  className="mt-2 flex flex-wrap gap-2"
                  role="group"
                  aria-label="Size"
               >
                  {SIZES.map((s) => (
                     <button
                        key={s}
                        className="btn"
                        aria-pressed={size === s}
                        onClick={() => setSize(s)}
                     >
                        {s}
                     </button>
                  ))}
               </div>
               <button
                  className="btn mt-6 w-full !py-3 font-bold"
                  onClick={() => add(p.id, size)}
               >
                  Add to bag ({size})
               </button>

               <Win title="details.txt" className="mt-6">
                  <p className="text-sm">Fabric: {p.fabric}</p>
                  <p className="text-sm">Care: {p.care}</p>
                  <p className="text-sm">
                     Shipping: free over ₹5,000. Exchanges within 7 days.
                  </p>
               </Win>
            </div>
         </section>
         <section className="mx-auto max-w-6xl px-4 pb-20">
            <h2 className="mb-8 font-display text-4xl">Wear it with</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
               {related.map((r, i) => (
                  <ProductCard key={r.id} p={r} i={i} />
               ))}
            </div>
         </section>
      </>
   );
}

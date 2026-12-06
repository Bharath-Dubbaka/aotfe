// components/Shop.jsx — product grid. Cards spring in on scroll.
"use client";
import { motion } from "motion/react";
import Win from "./Win";
import Photo from "./Photo";
import { PRODUCTS } from "../lib/data";

export default function Shop({ bag, onAdd }) {
   return (
      <section id="shop" className="mx-auto max-w-6xl px-4 py-24">
         <h2 className="mb-10 font-display text-5xl md:text-7xl">
            Collection <span className="te text-3xl">/ కలెక్షన్</span>
         </h2>

         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p, i) => (
               <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 60, rotate: i % 2 ? 2 : -2 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                     type: "spring",
                     stiffness: 90,
                     damping: 14,
                     delay: (i % 3) * 0.08,
                  }}
               >
                  <Win title={`${p.img.split("/").pop().replace(/-/g, "_")}`}>
                     {/* Photo from /public/images/products (pattern shows if file missing) */}
                     <motion.div whileHover={{ scale: 1.04 }}>
                        <Photo src={p.img} alt={p.name} fab={p.fab} />
                     </motion.div>
                     <div className="mt-3 flex items-end justify-between">
                        <div>
                           <p className="font-display text-2xl leading-tight">
                              {p.name}
                           </p>
                           <p className="te text-sm">{p.te}</p>
                        </div>
                        <p className="font-bold">
                           ₹{p.price.toLocaleString("en-IN")}
                        </p>
                     </div>
                     <button
                        className="btn mt-3 w-full"
                        onClick={() => onAdd(p.id)}
                     >
                        Add to bag{bag[p.id] ? ` (${bag[p.id]})` : ""}
                     </button>
                  </Win>
               </motion.div>
            ))}
         </div>
      </section>
   );
}

// components/ProductCard.jsx — one product window: photo, tag, name, price, quick add. Links to /product/[id].
"use client";
import Link from "next/link";
import { motion } from "motion/react";
import Win from "./Win";
import Photo from "./Photo";
import { useStore } from "../components/StoreContext";

export default function ProductCard({ p, i = 0 }) {
   const { add } = useStore();
   return (
      <motion.div
         layout
         initial={{ opacity: 0, y: 60, rotate: i % 2 ? 2 : -2 }}
         whileInView={{ opacity: 1, y: 0, rotate: 0 }}
         viewport={{ once: true, margin: "-60px" }}
         transition={{
            type: "spring",
            stiffness: 90,
            damping: 14,
            delay: (i % 3) * 0.08,
         }}
      >
         <Win title={p.img.split("/").pop().replace(/-/g, "_")}>
            <Link href={`/product/${p.id}`} className="group block">
               <div className="relative overflow-hidden">
                  <div className="transition-transform duration-500 group-hover:scale-105">
                     <Photo src={p.img} alt={p.name} fab={p.fab} />
                  </div>
                  {p.tag && (
                     <span className="bevel absolute left-2 top-2 px-2 py-0.5 text-xs">
                        {p.tag}
                     </span>
                  )}
               </div>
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
            </Link>
            <button className="btn mt-3 w-full" onClick={() => add(p.id, "M")}>
               Quick add (M)
            </button>
         </Win>
      </motion.div>
   );
}

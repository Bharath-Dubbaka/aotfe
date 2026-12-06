// components/Categories.jsx — home: shop by category (links to /shop?cat=...).
"use client";
import Link from "next/link";
import { motion } from "motion/react";
import Win from "./Win";
import Photo from "./Photo";
import { PRODUCTS } from "../lib/data";

const CATS = [
   ["Women", 1],
   ["Men", 2],
   ["Unisex", 3],
]; // [category, product id used for the cover image]

export default function Categories() {
   return (
      <section className="mx-auto max-w-6xl px-4 pt-24">
         <h2 className="mb-10 font-display text-5xl md:text-7xl">
            Shop by who&apos;s wearing
         </h2>
         <div className="grid gap-6 md:grid-cols-3">
            {CATS.map(([cat, pid], i) => {
               const p = PRODUCTS.find((x) => x.id === pid);
               return (
                  <motion.div
                     key={cat}
                     initial={{ opacity: 0, y: 40 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.1 }}
                  >
                     <Link href={`/shop?cat=${cat}`} className="group block">
                        <Win title={`${cat.toLowerCase()}.folder`}>
                           <div className="overflow-hidden">
                              <div className="transition-transform duration-500 group-hover:scale-110">
                                 <Photo
                                    src={p.img}
                                    alt={cat}
                                    fab={p.fab}
                                    className="aspect-[3/4]"
                                 />
                              </div>
                           </div>
                           <p className="mt-3 font-display text-3xl">{cat}</p>
                           <span className="btn mt-2 w-full text-center group-hover:bg-title group-hover:text-white">
                              Browse {cat}
                           </span>
                        </Win>
                     </Link>
                  </motion.div>
               );
            })}
         </div>
      </section>
   );
}

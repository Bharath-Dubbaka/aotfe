// components/Featured.jsx — home: first 3 products + link to full shop.
"use client";
import Link from "next/link";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "../lib/data";

export default function Featured() {
   return (
      <section className="mx-auto max-w-6xl px-4 py-24">
         <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-5xl md:text-7xl">
               Fresh off the loom
            </h2>
            <Link href="/shop" className="btn">
               View all pieces
            </Link>
         </div>
         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.slice(0, 3).map((p, i) => (
               <ProductCard key={p.id} p={p} i={i} />
            ))}
         </div>
      </section>
   );
}

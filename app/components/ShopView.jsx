// components/ShopView.jsx — /shop: category chips (from ?cat=), sort dropdown, product grid.
"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "../lib/data";

const CATS = ["All", "Women", "Men", "Unisex"];

export default function ShopView() {
   const params = useSearchParams();
   const [cat, setCat] = useState(
      CATS.includes(params.get("cat")) ? params.get("cat") : "All",
   );
   const [sort, setSort] = useState("new");

   const list = PRODUCTS.filter((p) => cat === "All" || p.cat === cat).sort(
      (a, b) =>
         sort === "low"
            ? a.price - b.price
            : sort === "high"
              ? b.price - a.price
              : a.id - b.id,
   );

   return (
      <section className="mx-auto max-w-6xl px-4 py-16">
         <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <div
               className="flex flex-wrap gap-2"
               role="group"
               aria-label="Category"
            >
               {CATS.map((c) => (
                  <button
                     key={c}
                     className="btn"
                     aria-pressed={cat === c}
                     onClick={() => setCat(c)}
                  >
                     {c}
                  </button>
               ))}
            </div>
            <label className="text-sm">
               Sort{" "}
               <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="bevel-in bg-bg p-1"
               >
                  <option value="new">Newest</option>
                  <option value="low">Price: low to high</option>
                  <option value="high">Price: high to low</option>
               </select>
            </label>
         </div>
         {list.length === 0 ? (
            <p>No pieces here yet. Try another category.</p>
         ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
               {list.map((p, i) => (
                  <ProductCard key={p.id} p={p} i={i} />
               ))}
            </div>
         )}
      </section>
   );
}

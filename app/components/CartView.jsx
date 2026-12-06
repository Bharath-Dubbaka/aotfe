// components/CartView.jsx — /cart: line items, qty +/-, shipping rule, demo checkout.
"use client";
import { useState } from "react";
import Link from "next/link";
import Win from "./Win";
import Photo from "./Photo";
import { useStore } from "../components/StoreContext";
import { FREE_SHIP } from "../lib/data";

export default function CartView() {
   const { lines, total, setQty, clear } = useStore();
   const [ordered, setOrdered] = useState(false);
   const shipping = total >= FREE_SHIP || total === 0 ? 0 : 199;
   const money = (n) => `₹${n.toLocaleString("en-IN")}`;

   if (ordered)
      return (
         <section className="mx-auto max-w-lg px-4 py-20">
            <Win title="order_placed.exe">
               <p className="font-display text-3xl">Order placed (demo)</p>
               <p className="mt-2 text-sm">
                  Payments and order tracking arrive with the backend.
               </p>
               <Link href="/shop" className="btn mt-4">
                  Keep shopping
               </Link>
            </Win>
         </section>
      );
   if (lines.length === 0)
      return (
         <section className="mx-auto max-w-lg px-4 py-20">
            <Win title="bag.exe">
               <p>Your bag is empty.</p>
               <Link href="/shop" className="btn mt-3">
                  Browse the shop
               </Link>
            </Win>
         </section>
      );

   return (
      <section className="mx-auto grid max-w-5xl gap-8 px-4 py-16 md:grid-cols-[1fr_320px]">
         <div className="grid gap-4">
            {lines.map((l) => (
               <Win
                  key={l.id + l.size}
                  title={`${l.product.name.toLowerCase().replace(/ /g, "_")}.item`}
               >
                  <div className="flex gap-4">
                     <div className="w-24 shrink-0">
                        <Photo
                           src={l.product.img}
                           alt={l.product.name}
                           fab={l.product.fab}
                        />
                     </div>
                     <div className="flex-1">
                        <p className="font-display text-2xl">
                           {l.product.name}
                        </p>
                        <p className="text-sm">
                           Size {l.size} · {money(l.product.price)}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                           <button
                              className="btn"
                              aria-label="Decrease"
                              onClick={() => setQty(l.id, l.size, l.qty - 1)}
                           >
                              −
                           </button>
                           <span>{l.qty}</span>
                           <button
                              className="btn"
                              aria-label="Increase"
                              onClick={() => setQty(l.id, l.size, l.qty + 1)}
                           >
                              +
                           </button>
                           <button
                              className="btn ml-auto"
                              onClick={() => setQty(l.id, l.size, 0)}
                           >
                              Remove
                           </button>
                        </div>
                     </div>
                  </div>
               </Win>
            ))}
         </div>
         <Win title="summary.txt" className="self-start">
            <p className="flex justify-between">
               <span>Subtotal</span>
               <span>{money(total)}</span>
            </p>
            <p className="flex justify-between">
               <span>Shipping</span>
               <span>{shipping ? money(shipping) : "Free"}</span>
            </p>
            <p className="mt-2 flex justify-between border-t-2 border-fg pt-2 font-bold">
               <span>Total</span>
               <span>{money(total + shipping)}</span>
            </p>
            {shipping > 0 && (
               <p className="mt-2 text-xs">
                  Add {money(FREE_SHIP - total)} more for free shipping.
               </p>
            )}
            <button
               className="btn mt-4 w-full !py-2 font-bold"
               onClick={() => {
                  clear();
                  setOrdered(true);
               }}
            >
               Place order (demo)
            </button>
         </Win>
      </section>
   );
}

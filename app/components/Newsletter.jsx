// components/Newsletter.jsx — email signup (demo only; connect EmailJS/backend later).
"use client";
import { useState } from "react";
import Win from "./Win";

export default function Newsletter() {
   const [done, setDone] = useState(false);
   return (
      <section className="mx-auto max-w-2xl px-4 py-24">
         <Win title="join_the_list.exe">
            <p className="font-display text-3xl">First look at every drop</p>
            <p className="mt-1 text-sm">
               One email a month. New pieces, restocks, studio sales.
            </p>
            {done ? (
               <p className="mt-4 font-bold">You&apos;re on the list.</p>
            ) : (
               <form
                  className="mt-4 flex flex-wrap gap-2"
                  onSubmit={(e) => {
                     e.preventDefault();
                     setDone(true); /* TODO: backend */
                  }}
               >
                  <input
                     type="email"
                     required
                     placeholder="you@email.com"
                     aria-label="Email"
                     className="bevel-in min-w-0 flex-1 bg-bg p-2"
                  />
                  <button className="btn">Subscribe</button>
               </form>
            )}
         </Win>
      </section>
   );
}

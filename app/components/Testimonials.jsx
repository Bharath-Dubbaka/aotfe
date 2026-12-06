// components/Testimonials.jsx — rotating customer quotes (auto + prev/next).
"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Win from "./Win";
import { REVIEWS } from "../lib/data";

export default function Testimonials() {
   const [i, setI] = useState(0);
   const go = (d) => setI((v) => (v + d + REVIEWS.length) % REVIEWS.length);
   useEffect(() => {
      const t = setInterval(() => go(1), 6000);
      return () => clearInterval(t);
   }, [i]);

   return (
      <section className="desktop border-y-2 border-fg px-4 py-24">
         <div className="mx-auto max-w-2xl">
            <Win title="reviews.exe">
               <AnimatePresence mode="wait">
                  <motion.div
                     key={i}
                     initial={{ opacity: 0, x: 30 }}
                     animate={{ opacity: 1, x: 0 }}
                     exit={{ opacity: 0, x: -30 }}
                     transition={{ duration: 0.3 }}
                  >
                     <p className="font-display text-3xl leading-snug">
                        &ldquo;{REVIEWS[i].q}&rdquo;
                     </p>
                     <p className="mt-3 text-sm">{REVIEWS[i].n}</p>
                  </motion.div>
               </AnimatePresence>
               <div className="mt-4 flex gap-2">
                  <button
                     className="btn"
                     onClick={() => go(-1)}
                     aria-label="Previous review"
                  >
                     Prev
                  </button>
                  <button
                     className="btn"
                     onClick={() => go(1)}
                     aria-label="Next review"
                  >
                     Next
                  </button>
               </div>
            </Win>
         </div>
      </section>
   );
}

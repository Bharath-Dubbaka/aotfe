// components/PageHead.jsx — title banner at the top of inner pages.
"use client";
import { motion } from "motion/react";

export default function PageHead({ title, te, sub }) {
   return (
      <section className="desktop border-b-2 border-fg px-6 py-16 md:py-24">
         <div className="mx-auto max-w-6xl">
            <motion.h1
               initial={{ y: 50, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
               className="font-display text-6xl text-a [text-shadow:3px_3px_0_var(--fg)] md:text-8xl"
            >
               {title}{" "}
               <span className="te text-3xl text-fg [text-shadow:none] md:text-4xl">
                  / {te}
               </span>
            </motion.h1>
            {sub && <p className="mt-4 max-w-xl">{sub}</p>}
         </div>
      </section>
   );
}

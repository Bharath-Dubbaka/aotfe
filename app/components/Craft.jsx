// components/Craft.jsx — "loom to wardrobe": a real 4-step sequence, so numbering is meaningful.
"use client";
import { motion } from "motion/react";
import Win from "./Win";
import { CRAFT } from "../lib/data";

export default function Craft() {
   return (
      <section className="mx-auto max-w-6xl px-4 py-24">
         <h2 className="mb-10 font-display text-5xl md:text-7xl">
            Loom to wardrobe <span className="te text-3xl">/ నేత నుండి</span>
         </h2>
         <div className="grid gap-6 md:grid-cols-4">
            {CRAFT.map((s, i) => (
               <motion.div
                  key={s.t}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
               >
                  <Win title={`step_${i + 1}_of_4.exe`} className="h-full">
                     <p className="font-display text-3xl text-a">{s.t}</p>
                     <p className="mt-2 text-sm">{s.d}</p>
                  </Win>
               </motion.div>
            ))}
         </div>
      </section>
   );
}

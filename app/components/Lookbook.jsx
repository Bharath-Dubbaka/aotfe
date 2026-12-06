// components/Lookbook.jsx — section pins to the screen; vertical scroll moves cards sideways.
"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Win from "./Win";
import Photo from "./Photo";
import { LOOKS } from "../lib/data";

export default function Lookbook() {
   const ref = useRef(null);
   // progress 0→1 across the tall (320vh) wrapper
   const { scrollYProgress } = useScroll({
      target: ref,
      offset: ["start start", "end end"],
   });
   const x = useTransform(scrollYProgress, [0, 1], ["0%", "-62%"]); // tweak -62% if you add/remove looks

   return (
      <section id="lookbook" ref={ref} className="relative h-[320vh]">
         <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
            <h2 className="mb-6 px-6 font-display text-5xl md:text-7xl">
               Lookbook <span className="te text-3xl">/ లుక్‌బుక్</span>
            </h2>
            <motion.div style={{ x }} className="flex gap-6 px-6">
               {LOOKS.map((look, i) => (
                  <Win
                     key={look.title}
                     title={`look_0${i + 1}.bmp`}
                     className="w-[70vw] shrink-0 md:w-[34vw]"
                  >
                     <Photo src={look.img} alt={look.title} fab={i % 4} />
                     <p className="mt-3 font-display text-2xl">{look.title}</p>
                  </Win>
               ))}
            </motion.div>
         </div>
      </section>
   );
}

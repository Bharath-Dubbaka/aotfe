// components/Hero.jsx — the "desktop": big brand name + draggable windows.
"use client";
import { motion } from "motion/react";
import Win from "./Win";
import Photo from "./Photo";
import { HERO_IMG } from "../lib/data";

export default function Hero({ onShop }) {
   return (
      <section className="desktop relative min-h-screen overflow-hidden p-4 md:p-10">
         {/* One orchestrated entrance: the brand name rises in */}
         <motion.h1
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative z-0 mt-10 font-display text-[16vw] leading-[0.85] text-a [text-shadow:4px_4px_0_var(--fg)] md:text-[11vw]"
         >
            avakaya
            <br />
            on toast
         </motion.h1>
         <p className="te mt-3 text-2xl font-extrabold md:text-4xl">
            అవకాయ ఆన్ టోస్ట్
         </p>

         {/* Mobile: stacked. Desktop (md+): windows float absolutely and can be dragged */}
         <div className="relative mt-8 grid gap-6 md:absolute md:inset-0 md:mt-0 md:block">
            <Win
               drag
               title="readme.txt"
               className="md:absolute md:right-[8%] md:top-[14%] md:w-80"
            >
               <p className="font-display text-2xl">
                  Telugu retro. Modern cut.
               </p>
               <p className="mt-2 text-sm">
                  Handloom soul, 90s Hyderabad attitude. Drag these windows
                  around, then go shopping.
               </p>
               <button className="btn mt-3" onClick={onShop}>
                  Open collection
               </button>
            </Win>
            <Win
               drag
               title="new_drop.exe"
               className="md:absolute md:bottom-[10%] md:right-[26%] md:w-64"
            >
               <Photo
                  src={HERO_IMG}
                  alt="Monsoon 26 drop"
                  fab={0}
                  className="aspect-square"
               />
               <p className="mt-2 text-sm">
                  Monsoon &apos;26: 12 pieces, loom-to-order.
               </p>
            </Win>
            <Win
               drag
               title="my_computer"
               className="md:absolute md:bottom-[8%] md:left-[4%] md:w-60"
            >
               <p className="te text-lg">చేతితో నేసిన • handwoven</p>
               <p className="mt-1 text-sm">
                  Designed by working industry designers, cut in small batches.
               </p>
            </Win>
         </div>
      </section>
   );
}

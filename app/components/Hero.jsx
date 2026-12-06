// components/Hero.jsx — editorial fashion hero.
// Interactions: mouse-parallax layers + 3D-tilting cover shot, spinning badge, swinging price tag,
// scroll parallax, headline that slides up word by word AFTER the loader finishes.
"use client";
import { useRef } from "react";
import Link from "next/link";
import {
   motion,
   useMotionValue,
   useSpring,
   useTransform,
   useScroll,
} from "motion/react";
import Win from "./Win";
import Photo from "./Photo";
import { useStore } from "../components/StoreContext";
import { HERO_IMG, HERO_COVER } from "../lib/data";

const WORDS = ["Pickled", "colours.", "Toasted", "cuts."];

export default function Hero() {
   const { loaded } = useStore();
   const ref = useRef(null);

   // Mouse position inside the hero, -0.5 … 0.5, smoothed with springs
   const mx = useMotionValue(0),
      my = useMotionValue(0);
   const sx = useSpring(mx, { stiffness: 70, damping: 14 });
   const sy = useSpring(my, { stiffness: 70, damping: 14 });
   const rotY = useTransform(sx, [-0.5, 0.5], [-12, 12]);
   const rotX = useTransform(sy, [-0.5, 0.5], [10, -10]);
   const bgX = useTransform(sx, [-0.5, 0.5], [60, -60]);
   const stX = useTransform(sx, [-0.5, 0.5], [-30, 30]);
   const stY = useTransform(sy, [-0.5, 0.5], [-20, 20]);

   // Scroll parallax: text sinks, cover floats up
   const { scrollYProgress } = useScroll({
      target: ref,
      offset: ["start start", "end start"],
   });
   const textY = useTransform(scrollYProgress, [0, 1], [0, 160]);
   const coverY = useTransform(scrollYProgress, [0, 1], [0, -80]);

   const onMove = (e) => {
      const r = ref.current.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width - 0.5);
      my.set((e.clientY - r.top) / r.height - 0.5);
   };

   return (
      <section
         ref={ref}
         onMouseMove={onMove}
         className="desktop relative overflow-hidden px-6 pb-24 pt-12 md:min-h-[92vh]"
      >
         {/* Giant outlined wordmark drifting opposite to the mouse */}
         <motion.div
            style={{ x: bgX }}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 left-1/2 -translate-y-1/2 select-none text-center font-display text-[10vw] leading-none text-transparent opacity-25 [-webkit-text-stroke:2px_var(--fg)]"
         >
            avakaya
         </motion.div>

         <div className="relative mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
            {/* LEFT: headline + CTAs */}
            <motion.div style={{ y: textY }}>
               <h1 className="font-display text-[15vw] leading-[0.88] md:text-[7vw]">
                  {WORDS.map((w, i) => (
                     <span key={w} className="block overflow-hidden pb-1">
                        <motion.span
                           className={`block ${i % 2 ? "text-a" : ""}`}
                           initial={{ y: "110%" }}
                           animate={{ y: loaded ? 0 : "110%" }}
                           transition={{
                              duration: 0.8,
                              delay: i * 0.12,
                              ease: [0.2, 0.8, 0.2, 1],
                           }}
                        >
                           {w}
                        </motion.span>
                     </span>
                  ))}
               </h1>
               <p className="te mt-3 text-2xl font-extrabold">
                  అవకాయ ఆన్ టోస్ట్
               </p>
               <p className="mt-4 max-w-md">
                  Handloom Telugu textiles, cut by designers who&apos;ve worked
                  in the fashion industry. Retro in spirit, modern in fit.
               </p>
               <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/shop" className="btn font-bold">
                     Shop Monsoon &apos;26
                  </Link>
                  <Link href="/lookbook" className="btn">
                     See the lookbook
                  </Link>
               </div>
            </motion.div>

            {/* RIGHT: tilting cover shot + stickers */}
            <motion.div
               style={{ y: coverY }}
               className="relative mx-auto w-full max-w-sm"
            >
               <motion.div
                  style={{
                     rotateX: rotX,
                     rotateY: rotY,
                     transformPerspective: 900,
                  }}
               >
                  <Win title="cover_monsoon26.jpg">
                     <Photo
                        src={HERO_COVER}
                        alt="Monsoon 26 cover look"
                        fab={0}
                     />
                  </Win>
               </motion.div>

               {/* Spinning circular badge */}
               <motion.div
                  style={{ x: stX, y: stY }}
                  className="absolute -left-10 -top-8 z-10"
               >
                  <svg
                     viewBox="0 0 120 120"
                     className="h-28 w-28 animate-[spin_14s_linear_infinite]"
                     aria-hidden
                  >
                     <defs>
                        <path
                           id="badge"
                           d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                        />
                     </defs>
                     <circle
                        cx="60"
                        cy="60"
                        r="58"
                        fill="var(--c)"
                        stroke="var(--fg)"
                        strokeWidth="2"
                     />
                     <text
                        fontSize="10"
                        letterSpacing="1.5"
                        fill="var(--fg)"
                        fontFamily="var(--f-ui)"
                     >
                        <textPath href="#badge">
                           HANDWOVEN ★ HYDERABAD CUT ★{" "}
                        </textPath>
                     </text>
                     <text
                        x="60"
                        y="68"
                        textAnchor="middle"
                        fontSize="26"
                        fill="var(--a)"
                     >
                        ★
                     </text>
                  </svg>
               </motion.div>

               {/* Swinging price tag */}
               <motion.div
                  animate={{ rotate: [-5, 5, -5] }}
                  transition={{
                     repeat: Infinity,
                     duration: 3,
                     ease: "easeInOut",
                  }}
                  style={{ transformOrigin: "top center" }}
                  className="bevel absolute -right-4 top-10 z-10 px-3 py-2 text-center"
               >
                  <p className="font-display text-xl">NEW</p>
                  <p className="text-xs">from ₹4,800</p>
               </motion.div>

               {/* Draggable mini window (desktop only) */}
               <Win
                  drag
                  title="new_drop.exe"
                  className="absolute -bottom-10 -right-16 z-10 hidden w-44 md:block"
               >
                  <Photo
                     src={HERO_IMG}
                     alt="New drop"
                     fab={2}
                     className="aspect-square"
                  />
               </Win>
            </motion.div>
         </div>
      </section>
   );
}

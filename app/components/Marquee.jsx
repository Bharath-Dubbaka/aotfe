// components/Marquee.jsx — infinite scrolling brand strip (GSAP).
"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const TEXT =
   "avakaya on toast ★ అవకాయ ఆన్ టోస్ట్ ★ spicy · tangy · made to last ★ ";

export default function Marquee() {
   const ref = useRef(null);

   useEffect(() => {
      // Content is duplicated, so moving -50% then looping is seamless
      const tween = gsap.to(ref.current, {
         xPercent: -50,
         duration: 28,
         ease: "none",
         repeat: -1,
      });
      return () => tween.kill();
   }, []);

   return (
      <div className="overflow-hidden border-y-2 border-fg bg-a py-3 text-white">
         <div
            ref={ref}
            className="flex w-max whitespace-nowrap font-display text-3xl"
         >
            <span>{TEXT.repeat(4)}</span>
            <span aria-hidden>{TEXT.repeat(4)}</span>
         </div>
      </div>
   );
}

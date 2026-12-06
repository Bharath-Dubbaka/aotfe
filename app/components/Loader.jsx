// components/Loader.jsx — intro screen: "avakaya on toast" draws itself stroke by stroke, then fills in.
// Calls onDone() when finished. Duration is controlled by DRAW / FILL below (seconds).
"use client";
import { useEffect } from "react";
import { motion } from "motion/react";

const DRAW = 2.6; // time to draw the outlines
const FILL = 0.6; // time to fade colour into the letters

// Each glyph is its own sub-path, so a dash longer than any letter outline draws every letter at once, left to right via delay
const textProps = {
   fontFamily: "var(--f-display), serif",
   fontSize: 120,
   textAnchor: "middle",
   strokeWidth: 2.5,
   strokeLinejoin: "round",
   strokeDasharray: 1400,
};

function Line({ y, children, delay }) {
   return (
      <motion.text
         x="400"
         y={y}
         {...textProps}
         stroke="var(--a)"
         initial={{ strokeDashoffset: 1400, fill: "rgba(0,0,0,0)" }}
         animate={{ strokeDashoffset: 0, fill: "var(--a)" }}
         transition={{
            strokeDashoffset: { duration: DRAW, delay, ease: "easeInOut" },
            fill: { duration: FILL, delay: delay + DRAW - 0.2 },
         }}
      >
         {children}
      </motion.text>
   );
}

export default function Loader({ onDone }) {
   // Hide after the animation has played + a short pause
   useEffect(() => {
      const t = setTimeout(onDone, (DRAW + FILL + 0.4 + 0.5) * 1000);
      return () => clearTimeout(t);
   }, [onDone]);

   return (
      <motion.div
         className="desktop fixed inset-0 z-[100] flex flex-col items-center justify-center"
         exit={{ y: "-100%" }} // slides up like a curtain
         transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
         role="status"
         aria-label="Loading"
      >
         <svg viewBox="0 0 800 330" className="w-[92vw] max-w-3xl" aria-hidden>
            <Line y={130} delay={0}>
               avakaya
            </Line>
            <Line y={270} delay={0.5}>
               on toast
            </Line>
         </svg>
         {/* Win95 style progress bar that fills in sync with the drawing */}
         <div className="bevel-in mt-6 h-5 w-64 bg-bg p-0.5">
            <motion.div
               className="h-full bg-title"
               initial={{ width: 0 }}
               animate={{ width: "100%" }}
               transition={{ duration: DRAW + 0.5, ease: "linear" }}
            />
         </div>
         <p className="te mt-3 text-lg">అవకాయ ఆన్ టోస్ట్</p>
      </motion.div>
   );
}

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

// Helper: animate an SVG path being drawn
const draw = (delay, dur = 0.8) => ({
   initial: { pathLength: 0 },
   animate: { pathLength: 1 },
   transition: { duration: dur, delay, ease: "easeInOut" },
});

// Toast slice + dollop of avakaya, drawn stroke by stroke (finishes inside the DRAW time)
function Toast() {
   return (
      <svg
         viewBox="0 -10 200 210"
         className="mb-2 h-32 w-32 md:h-40 md:w-40"
         aria-hidden
         fill="none"
         stroke="var(--fg)"
         strokeWidth="4"
         strokeLinecap="round"
         strokeLinejoin="round"
      >
         {/* bread outline */}
         <motion.path
            d="M45 95 C20 90 18 55 52 50 C58 22 142 22 148 50 C182 55 180 90 155 95 L155 165 Q155 182 138 182 L62 182 Q45 182 45 165 Z"
            {...draw(0, 1.4)}
         />
         {/* crumb line */}
         <motion.path
            d="M63 108 L63 160 Q63 168 70 168 L130 168 Q137 168 137 160 L137 108"
            {...draw(1.2, 0.6)}
         />
         {/* avakaya dollop fills with chilli red */}
         <motion.path
            d="M70 85 C68 66 95 60 108 68 C125 60 142 76 132 92 C126 106 90 108 76 100 C68 96 71 90 70 85 Z"
            fill="var(--a)"
            initial={{ pathLength: 0, fillOpacity: 0 }}
            animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{
               pathLength: { duration: 0.7, delay: 1.5 },
               fillOpacity: { duration: 0.4, delay: 2.1 },
            }}
         />
         {/* mustard seeds pop in */}
         {[
            [88, 84],
            [104, 90],
            [118, 82],
            [96, 97],
         ].map(([x, y], i) => (
            <motion.circle
               key={i}
               cx={x}
               cy={y}
               r="2.5"
               fill="var(--c)"
               stroke="none"
               initial={{ scale: 0 }}
               animate={{ scale: 1 }}
               transition={{ delay: 2.2 + i * 0.1 }}
            />
         ))}
         {/* steam */}
         {[
            "M80 14 C72 6 88 0 80 -8",
            "M100 12 C92 4 108 -2 100 -10",
            "M120 14 C112 6 128 0 120 -8",
         ].map((d, i) => (
            <motion.path key={i} d={d} {...draw(2.2 + i * 0.15, 0.5)} />
         ))}
      </svg>
   );
}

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
         <Toast />
         <svg viewBox="0 0 800 330" className="w-[92vw] max-w-2xl" aria-hidden>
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

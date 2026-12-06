// components/Win.jsx — reusable Windows 95 style window (title bar, minimise, close, optional drag).
"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { X, Minus } from "lucide-react";

export default function Win({ title, children, className = "", drag = false }) {
   const [open, setOpen] = useState(true); // closed windows disappear
   const [min, setMin] = useState(false); // minimised = title bar only
   if (!open) return null;

   return (
      <motion.div
         drag={drag}
         dragMomentum={false}
         whileDrag={{ scale: 1.02, zIndex: 40 }}
         className={`bevel ${className}`}
      >
         <div
            className={`titlebar flex items-center justify-between px-2 py-1 text-sm ${drag ? "cursor-grab active:cursor-grabbing" : ""}`}
         >
            <span className="truncate">{title}</span>
            <span className="flex gap-1">
               <button
                  className="btn !p-0.5"
                  aria-label="Minimise"
                  onClick={() => setMin(!min)}
               >
                  <Minus size={12} color="var(--fg)" />
               </button>
               <button
                  className="btn !p-0.5"
                  aria-label="Close"
                  onClick={() => setOpen(false)}
               >
                  <X size={12} color="var(--fg)" />
               </button>
            </span>
         </div>
         {!min && <div className="p-4">{children}</div>}
      </motion.div>
   );
}

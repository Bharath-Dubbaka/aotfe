// components/Header.jsx — sticky top: announcement ticker + logo + nav + bag. Hides on scroll down, returns on scroll up.
"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { ShoppingBag, Menu, X } from "lucide-react";
import Marquee from "./Marquee";
import { useStore } from "../components/StoreContext";
import { NAV, ANNOUNCE, THEMES } from "../lib/data";

export default function Header() {
   const { count, theme, setTheme } = useStore();
   const path = usePathname();
   const { scrollY } = useScroll();
   const [hidden, setHidden] = useState(false);
   const [open, setOpen] = useState(false);

   useMotionValueEvent(scrollY, "change", (y) =>
      setHidden(y > scrollY.getPrevious() && y > 200),
   );

   return (
      <motion.header
         animate={{ y: hidden ? "-100%" : 0 }}
         transition={{ duration: 0.3 }}
         className="sticky top-0 z-40"
      >
         <Marquee
            text={ANNOUNCE}
            duration={45}
            className="bg-fg py-1 text-xs text-bg"
         />
         <div className="bevel flex items-center justify-between !border-x-0 px-4 py-2">
            <Link href="/" className="font-display text-2xl leading-none">
               Avakaya <span className="text-a">On Toast</span>
            </Link>
            <nav className="hidden gap-2 md:flex" aria-label="Main">
               {NAV.map((n) => (
                  <Link
                     key={n.href}
                     href={n.href}
                     className="btn"
                     aria-current={path.startsWith(n.href) ? "page" : undefined}
                  >
                     {n.label}
                  </Link>
               ))}
            </nav>

            <label className="flex items-center gap-1 text-xs">
               <span className="hidden sm:inline">Theme</span>
               <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  aria-label="Colour theme"
                  className="bevel-in cursor-pointer bg-bg px-1 py-1"
               >
                  {THEMES.map((t) => (
                     <option key={t.id} value={t.id}>
                        {t.label}
                     </option>
                  ))}
               </select>
            </label>

            <div className="flex gap-2">
               <Link
                  href="/cart"
                  className="btn flex items-center gap-1"
                  aria-label={`Bag, ${count} items`}
               >
                  <ShoppingBag size={14} />
                  {count}
               </Link>
               <button
                  className="btn md:hidden"
                  aria-label="Menu"
                  onClick={() => setOpen(!open)}
               >
                  {open ? <X size={14} /> : <Menu size={14} />}
               </button>
            </div>
         </div>
         {open && (
            <nav className="bevel grid gap-1 p-2 md:hidden" aria-label="Mobile">
               {NAV.map((n) => (
                  <Link
                     key={n.href}
                     href={n.href}
                     className="btn"
                     onClick={() => setOpen(false)}
                  >
                     {n.label}
                  </Link>
               ))}
            </nav>
         )}
      </motion.header>
   );
}

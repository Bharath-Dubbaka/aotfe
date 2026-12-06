// components/Taskbar.jsx — fixed bottom bar: Start menu, THEME SWITCHER, bag, clock. Also the bag popup.
"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag } from "lucide-react";
import Win from "./Win";
import { THEMES, NAV, PRODUCTS } from "../lib/data.js";

export default function Taskbar({ theme, setTheme, bag, onNavigate }) {
   const [menu, setMenu] = useState(false);
   const [bagOpen, setBagOpen] = useState(false);
   const [time, setTime] = useState("");

   // Clock (set in an effect to avoid server/client hydration mismatch)
   useEffect(() => {
      const tick = () =>
         setTime(
            new Date().toLocaleTimeString([], {
               hour: "2-digit",
               minute: "2-digit",
            }),
         );
      tick();
      const iv = setInterval(tick, 30000);
      return () => clearInterval(iv);
   }, []);

   const lines = PRODUCTS.filter((p) => bag[p.id]);
   const count = lines.reduce((n, p) => n + bag[p.id], 0);
   const total = lines.reduce((s, p) => s + p.price * bag[p.id], 0);

   return (
      <>
         <AnimatePresence>
            {bagOpen && (
               <motion.div
                  key="bag"
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 40, opacity: 0 }}
                  className="fixed bottom-14 right-3 z-50 w-72"
               >
                  <Win title="bag.exe">
                     {count === 0 ? (
                        <p>
                           Your bag is empty. Add a piece from the collection.
                        </p>
                     ) : (
                        <>
                           {lines.map((p) => (
                              <p key={p.id} className="text-sm">
                                 {p.name} × {bag[p.id]}
                              </p>
                           ))}
                           <p className="mt-3 border-t-2 border-fg pt-2 font-bold">
                              Total ₹{total.toLocaleString("en-IN")}
                           </p>
                           <button className="btn mt-2 w-full">
                              Checkout (demo)
                           </button>
                        </>
                     )}
                  </Win>
               </motion.div>
            )}
            {menu && (
               <motion.ul
                  key="menu"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bevel fixed bottom-14 left-2 z-50 w-48 p-1"
               >
                  {NAV.map((n) => (
                     <li key={n.id}>
                        <button
                           className="w-full px-3 py-2 text-left hover:bg-title hover:text-white"
                           onClick={() => {
                              setMenu(false);
                              onNavigate(n.id);
                           }}
                        >
                           {n.label}
                        </button>
                     </li>
                  ))}
               </motion.ul>
            )}
         </AnimatePresence>

         <nav className="bevel fixed inset-x-0 bottom-0 z-50 flex items-center gap-2 !border-x-0 !border-b-0 px-2 py-1.5">
            <button
               className="btn font-bold"
               aria-pressed={menu}
               onClick={() => setMenu(!menu)}
            >
               ★ Start
            </button>

            {/* THEME SWITCHER — one button per palette in lib/data.js */}
            <div
               className="mx-auto flex items-center gap-1"
               role="group"
               aria-label="Colour theme"
            >
               {THEMES.map((t) => (
                  <button
                     key={t.id}
                     className="btn text-xs"
                     aria-pressed={theme === t.id}
                     onClick={() => setTheme(t.id)}
                  >
                     {t.label}
                  </button>
               ))}
            </div>

            <button
               className="btn flex items-center gap-1"
               aria-pressed={bagOpen}
               onClick={() => setBagOpen(!bagOpen)}
            >
               <ShoppingBag size={14} />
               {count}
            </button>
            <span className="bevel-in hidden px-2 py-1 text-xs sm:block">
               {time}
            </span>
         </nav>
      </>
   );
}

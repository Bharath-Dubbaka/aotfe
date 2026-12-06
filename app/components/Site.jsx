// components/Site.jsx — page orchestrator: holds theme + bag state, composes sections.
"use client";
import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import useTheme from "../components/hooks/useTheme";
import useSmoothScroll from "../components/hooks/useSmoothScroll";
import Hero from "./Hero";
import Marquee from "./Marquee";
import Shop from "./Shop";
import Lookbook from "./Lookbook";
import Contact from "./Contact";
import Taskbar from "./Taskbar";
import Loader from "./Loader";

export default function Site() {
   const [theme, setTheme] = useTheme();
   const [bag, setBag] = useState({}); // { [productId]: quantity }
   const [loading, setLoading] = useState(true); // intro loader
   useSmoothScroll();

   // Lock scrolling while the loader is on screen
   useEffect(() => {
      document.documentElement.style.overflow = loading ? "hidden" : "";
   }, [loading]);

   const addToBag = (id) => setBag((b) => ({ ...b, [id]: (b[id] || 0) + 1 }));
   const scrollTo = (id) =>
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

   return (
      <main className="pb-14">
         <AnimatePresence>
            {loading && <Loader onDone={() => setLoading(false)} />}
         </AnimatePresence>{" "}
         {/* pb-14 keeps content clear of the fixed taskbar */}
         <Hero onShop={() => scrollTo("shop")} />
         <Marquee />
         <Shop bag={bag} onAdd={addToBag} />
         <Lookbook />
         <Contact />
         <Taskbar
            theme={theme}
            setTheme={setTheme}
            bag={bag}
            onNavigate={scrollTo}
         />
      </main>
   );
}

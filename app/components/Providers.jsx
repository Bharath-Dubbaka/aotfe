// components/Providers.jsx — global shell: loader, header, page content, footer, taskbar, toast.
"use client";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { StoreProvider, useStore } from "../components/StoreContext";
import useSmoothScroll from "./hooks/useSmoothScroll";
import Loader from "./Loader";
import Header from "./Header";
import Footer from "./Footer";
import Taskbar from "./Taskbar";

function Shell({ children }) {
   const { loaded, setLoaded, toast } = useStore();
   useSmoothScroll();
   // lock scroll while the loader is up
   useEffect(() => {
      document.documentElement.style.overflow = loaded ? "" : "hidden";
   }, [loaded]);

   return (
      <>
         <AnimatePresence>
            {!loaded && <Loader onDone={() => setLoaded(true)} />}
         </AnimatePresence>
         <Header />
         <main className="min-h-screen">{children}</main>
         <Footer />
         {/* <Taskbar /> */}
         <AnimatePresence>
            {toast && (
               <motion.div
                  key={toast}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  className="bevel fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 px-4 py-2 text-sm"
                  role="status"
               >
                  ✔ {toast}
               </motion.div>
            )}
         </AnimatePresence>
      </>
   );
}

export default function Providers({ children }) {
   return (
      <StoreProvider>
         <Shell>{children}</Shell>
      </StoreProvider>
   );
}

// context/StoreContext.jsx — global state: theme, cart (both saved in localStorage), loader flag, toast message.
"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { PRODUCTS } from "../lib/data";

const Store = createContext(null);
export const useStore = () => useContext(Store);

export function StoreProvider({ children }) {
   const [theme, setTheme] = useState("avakaya");
   const [cart, setCart] = useState([]); // [{ id, size, qty }]
   const [ready, setReady] = useState(false); // true once localStorage has been read
   const [loaded, setLoaded] = useState(false); // true once the intro loader is finished
   const [toast, setToast] = useState(null);

   // Restore saved theme + cart on first load
   useEffect(() => {
      try {
         const t = localStorage.getItem("aot-theme");
         if (t) setTheme(t);
         setCart(JSON.parse(localStorage.getItem("aot-cart") || "[]"));
      } catch {}
      setReady(true);
   }, []);
   useEffect(() => {
      document.documentElement.dataset.theme = theme;
      if (ready) localStorage.setItem("aot-theme", theme);
   }, [theme, ready]);
   useEffect(() => {
      if (ready) localStorage.setItem("aot-cart", JSON.stringify(cart));
   }, [cart, ready]);
   useEffect(() => {
      if (!toast) return;
      const t = setTimeout(() => setToast(null), 2200);
      return () => clearTimeout(t);
   }, [toast]);

   const add = (id, size = "M", qty = 1) => {
      setCart((c) => {
         const i = c.findIndex((l) => l.id === id && l.size === size);
         if (i < 0) return [...c, { id, size, qty }];
         const n = [...c];
         n[i] = { ...n[i], qty: n[i].qty + qty };
         return n;
      });
      setToast(
         `${PRODUCTS.find((p) => p.id === id)?.name} (${size}) added to bag`,
      );
   };
   const setQty = (id, size, qty) =>
      setCart((c) =>
         qty <= 0
            ? c.filter((l) => !(l.id === id && l.size === size))
            : c.map((l) =>
                 l.id === id && l.size === size ? { ...l, qty } : l,
              ),
      );
   const clear = () => setCart([]);

   const lines = useMemo(
      () =>
         cart
            .map((l) => ({
               ...l,
               product: PRODUCTS.find((p) => p.id === l.id),
            }))
            .filter((l) => l.product),
      [cart],
   );
   const count = lines.reduce((n, l) => n + l.qty, 0);
   const total = lines.reduce((s, l) => s + l.qty * l.product.price, 0);

   return (
      <Store.Provider
         value={{
            theme,
            setTheme,
            lines,
            count,
            total,
            add,
            setQty,
            clear,
            loaded,
            setLoaded,
            toast,
         }}
      >
         {children}
      </Store.Provider>
   );
}

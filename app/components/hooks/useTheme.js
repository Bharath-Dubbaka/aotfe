// hooks/useTheme.js — current palette, applied to <html data-theme> and saved in localStorage.
"use client";
import { useEffect, useState } from "react";

export default function useTheme() {
   const [theme, setTheme] = useState("avakaya");

   // On first load: restore the saved palette
   useEffect(() => {
      const saved = localStorage.getItem("aot-theme");
      if (saved) setTheme(saved);
   }, []);

   // Whenever it changes: apply + save
   useEffect(() => {
      document.documentElement.dataset.theme = theme;
      localStorage.setItem("aot-theme", theme);
   }, [theme]);

   return [theme, setTheme];
}

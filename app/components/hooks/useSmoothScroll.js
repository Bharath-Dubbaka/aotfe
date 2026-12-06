// hooks/useSmoothScroll.js — Lenis inertia scrolling for the whole page.
"use client";
import { useEffect } from "react";
import Lenis from "lenis";

export default function useSmoothScroll() {
   useEffect(() => {
      const lenis = new Lenis({ lerp: 0.09 }); // lower = floatier
      let id = requestAnimationFrame(function raf(t) {
         lenis.raf(t);
         id = requestAnimationFrame(raf);
      });
      return () => {
         cancelAnimationFrame(id);
         lenis.destroy();
      };
   }, []);
}

// components/Footer.jsx — site footer with big wordmark and links.
import Link from "next/link";
import { NAV } from "../lib/data";

export default function Footer() {
   return (
      <footer className="mt-10 border-t-2 border-fg bg-fg px-6 pb-12 pt-12 text-bg">
         <p className="font-display text-[14vw] leading-[0.85] md:text-[9vw]">
            avakaya on toast
         </p>
         <div className="mt-8 grid gap-8 text-sm sm:grid-cols-3">
            <div>
               <p className="font-bold">Explore</p>
               <ul className="mt-2 grid gap-1">
                  {NAV.map((n) => (
                     <li key={n.href}>
                        <Link
                           href={n.href}
                           className="underline-offset-4 hover:underline"
                        >
                           {n.label}
                        </Link>
                     </li>
                  ))}
               </ul>
            </div>
            <div>
               <p className="font-bold">Help</p>
               <ul className="mt-2 grid gap-1">
                  <li>Shipping across India, 3–6 days</li>
                  <li>Easy 7-day exchanges</li>
                  <li>Size guide on every product</li>
               </ul>
            </div>
            <div>
               <p className="te text-lg">అవకాయ ఆన్ టోస్ట్</p>
               <p className="mt-2">Telugu retro. Modern cut.</p>
               <p className="mt-2 opacity-70">
                  © 2026 avakaya on toast · demo build
               </p>
            </div>
         </div>
      </footer>
   );
}

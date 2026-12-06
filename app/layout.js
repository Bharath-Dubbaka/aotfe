// app/layout.js — root layout. Loads fonts and sets the default theme.
import { Abril_Fatface, Space_Mono, Noto_Sans_Telugu } from "next/font/google";
import "./globals.css";
import Providers from "../app/components/Providers.jsx";

// Display font: fat retro poster serif for headings
const display = Abril_Fatface({
   weight: "400",
   subsets: ["latin"],
   variable: "--f-display",
});
// UI font: monospace gives the 90s system feel for buttons/labels/body
const ui = Space_Mono({
   weight: ["400", "700"],
   subsets: ["latin"],
   variable: "--f-ui",
});
// Telugu script font (used with the .te class)
const te = Noto_Sans_Telugu({
   subsets: ["telugu"],
   weight: ["500", "800"],
   variable: "--f-te",
});

export const metadata = {
   title: "avakaya on toast — retro desi fashion",
   description: "Telugu retro, modern cut. Demo storefront.",
};

export default function RootLayout({ children }) {
   return (
      // suppressHydrationWarning: theme attribute is changed on the client from localStorage
      <html
         lang="en"
         data-theme="avakaya"
         suppressHydrationWarning
         className={`${display.variable} ${ui.variable} ${te.variable}`}
      >
         <body>
            <Providers>{children}</Providers>
         </body>{" "}
      </html>
   );
}

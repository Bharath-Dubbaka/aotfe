// app/not-found.js — 404 page in Win95 style.
import Link from "next/link";
import Win from "../app/components/Win";
export default function NotFound() {
   return (
      <section className="desktop flex min-h-[70vh] items-center justify-center p-6">
         <Win title="error.exe" className="max-w-sm">
            <p className="font-display text-3xl">404: toast not found</p>
            <p className="mt-2 text-sm">
               That page doesn&apos;t exist. Head back to the shop.
            </p>
            <Link href="/shop" className="btn mt-4">
               Go to shop
            </Link>
         </Win>
      </section>
   );
}

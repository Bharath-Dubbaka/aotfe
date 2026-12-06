// app/shop/page.js — /shop (filters read ?cat=Women etc. so useSearchParams needs <Suspense>)
import { Suspense } from "react";
import PageHead from "../components/PageHead";
import ShopView from "../components/ShopView";
export const metadata = { title: "Shop — avakaya on toast" };
export default function Page() {
   return (
      <>
         <PageHead
            title="Shop"
            te="షాప్"
            sub="Every piece is made in small batches. When it's gone, it's gone."
         />
         <Suspense fallback={null}>
            <ShopView />
         </Suspense>
      </>
   );
}

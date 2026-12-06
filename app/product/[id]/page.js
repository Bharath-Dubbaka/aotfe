// app/product/[id]/page.js — /product/3 (details render client-side from lib/data.js)
import ProductView from "../../components/ProductView";

import { PRODUCTS } from "../../lib/data";

export function generateStaticParams() {
   return PRODUCTS.map((p) => ({ id: String(p.id) }));
}

export default function Page() {
   return <ProductView />;
}

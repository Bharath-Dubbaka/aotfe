// app/product/[id]/page.js — /product/3 (details render client-side from lib/data.js)
import ProductView from "../../components/ProductView";
export default function Page() {
   return <ProductView />;
}

// app/cart/page.js — /cart
import PageHead from "../components/PageHead";
import CartView from "../components/CartView";
export const metadata = { title: "Your bag — avakaya on toast" };
export default function Page() {
   return (
      <>
         <PageHead title="Your bag" te="బ్యాగ్" />
         <CartView />
      </>
   );
}

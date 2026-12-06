// app/lookbook/page.js — /lookbook
import Lookbook from "../components/Lookbook";
import Newsletter from "../components/Newsletter";
export const metadata = { title: "Lookbook — avakaya on toast" };
export default function Page() {
   return (
      <>
         <Lookbook />
         <Newsletter />
      </>
   );
}

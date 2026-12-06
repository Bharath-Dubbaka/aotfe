// app/contact/page.js — /contact
import PageHead from "../components/PageHead";
import Contact from "../components/Contact";
import Win from "../components/Win";
export const metadata = { title: "Contact — avakaya on toast" };
export default function Page() {
   return (
      <>
         <PageHead
            title="Contact"
            te="సంప్రదించండి"
            sub="Orders, custom fits, wholesale. We reply within a day."
         />
         <div className="mx-auto grid max-w-5xl gap-8 px-4 py-20 md:grid-cols-2">
            <Contact />
            <Win title="studio.txt" className="self-start">
               <p className="font-display text-2xl">Visit the studio</p>
               <p className="mt-2 text-sm">
                  Road No. 36, Jubilee Hills, Hyderabad (placeholder address)
               </p>
               <p className="mt-2 text-sm">Mon–Sat, 11am–8pm</p>
               <p className="mt-2 text-sm">
                  hello@avakayaontoast.com (placeholder)
               </p>
            </Win>
         </div>
      </>
   );
}

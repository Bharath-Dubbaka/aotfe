// app/about/page.js — /about
import PageHead from "../components/PageHead";
import Win from "../components/Win";
import Craft from "../components/Craft";
export const metadata = { title: "Our story — avakaya on toast" };
const VALUES = [
   [
      "Handloom first",
      "Every fabric is woven by hand. We pay weavers up front, before the first thread.",
   ],
   [
      "Small batches",
      "Pieces are made in runs of 50 or fewer, so nothing sits in a warehouse.",
   ],
   [
      "Designer cuts",
      "Our patterns come from designers who have worked in couture and streetwear.",
   ],
];
export default function Page() {
   return (
      <>
         <PageHead
            title="Our story"
            te="మా కథ"
            sub="A Hyderabad label that puts Telugu textile traditions in a modern wardrobe."
         />
         <section className="mx-auto grid max-w-5xl gap-8 px-4 py-20 md:grid-cols-2">
            <Win title="story.txt">
               <p className="font-display text-3xl">
                  Avakaya goes with everything.
               </p>
               <p className="mt-3">
                  Mango pickle on hot toast is a Telugu household secret:
                  simple, loud and impossible to forget. That is how we think
                  about clothes. Start with honest handloom, add one bold
                  colour, and cut it so it feels current.
               </p>
               <p className="mt-3">
                  The label was started by designers who spent years in fashion
                  houses and wanted to make something rooted at home.
               </p>
            </Win>
            <div className="grid gap-4">
               {VALUES.map(([t, d]) => (
                  <Win
                     key={t}
                     title={`${t.toLowerCase().replace(/ /g, "_")}.txt`}
                  >
                     <p className="font-display text-xl">{t}</p>
                     <p className="mt-1 text-sm">{d}</p>
                  </Win>
               ))}
            </div>
         </section>
         <Craft />
      </>
   );
}

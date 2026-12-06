// app/page.js — HOME. Sections are client components; this file stays a server component.
import Hero from "../app/components/Hero";
import Marquee from "../app/components/Marquee";
import Categories from "../app/components/Categories";
import Featured from "../app/components/Featured";
import Craft from "../app/components/Craft";
import Lookbook from "../app/components/Lookbook";
import Testimonials from "../app/components/Testimonials";
import Newsletter from "../app/components/Newsletter";

export default function Page() {
   return (
      <>
         <Hero />
         <Marquee />
         <Categories />
         <Featured />
         <Craft />
         <Lookbook />
         <Testimonials />
         <Newsletter />
      </>
   );
}

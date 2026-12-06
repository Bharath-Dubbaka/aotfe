// components/Contact.jsx — contact form. EmailJS is installed; wire it up here later.
"use client";
import { useState } from "react";
import Win from "./Win";
// import emailjs from "@emailjs/browser";

export default function Contact() {
   const [sent, setSent] = useState(false);

   function handleSubmit(e) {
      e.preventDefault();
      // TODO (backend phase):
      // emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, e.target, PUBLIC_KEY).then(() => setSent(true));
      setSent(true); // demo: just show success
   }

   return (
      <section id="contact" className="mx-auto max-w-2xl px-4 py-24">
         <Win title="write_to_us.doc">
            {sent ? (
               <p className="font-display text-2xl">
                  Sent. We&apos;ll reply soon.
               </p>
            ) : (
               <form className="grid gap-3" onSubmit={handleSubmit}>
                  <label>
                     Name
                     <input
                        name="name"
                        required
                        className="bevel-in mt-1 w-full bg-bg p-2"
                     />
                  </label>
                  <label>
                     Email
                     <input
                        name="email"
                        type="email"
                        required
                        className="bevel-in mt-1 w-full bg-bg p-2"
                     />
                  </label>
                  <label>
                     Message
                     <textarea
                        name="message"
                        rows={4}
                        className="bevel-in mt-1 w-full bg-bg p-2"
                     />
                  </label>
                  <button className="btn self-start">Send message</button>
               </form>
            )}
         </Win>
         <p className="mt-10 text-center text-sm">
            © 2026 avakaya on toast · demo build
         </p>
      </section>
   );
}

// components/Photo.jsx — shows a photo from /public; if the file is missing, the CSS fabric pattern stays visible.
"use client";
import { useState } from "react";
import Image from "next/image";

export default function Photo({
   src,
   alt,
   fab = 0,
   className = "aspect-[4/5]",
}) {
   const [failed, setFailed] = useState(false);
   return (
      <div
         className={`fab-${fab} bevel-in relative overflow-hidden ${className}`}
      >
         {!failed && (
            <Image
               src={src}
               alt={alt}
               fill
               sizes="(max-width:768px) 90vw, 400px"
               className="object-cover"
               onError={() => setFailed(true)}
            />
         )}
      </div>
   );
}

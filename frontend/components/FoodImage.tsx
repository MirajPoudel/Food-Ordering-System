"use client";

import { useState } from "react";
import { Utensils } from "lucide-react";

// Shows an icon if the photo can't be loaded.
export default function FoodImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-orange-100 text-orange-600 ${className}`}>
        <Utensils />
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}

"use client";

import { useState } from "react";
import { GiWheat } from "react-icons/gi";

// Shows a farm-themed placeholder if the image link is broken or slow to load.
export default function SafeImg({ src, alt, className = "" }: { src?: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div role="img" aria-label={alt} className={`grid place-items-center bg-gradient-to-br from-primary/20 to-accent/20 text-primary ${className}`}>
        <GiWheat className="h-1/3 w-1/3 max-h-16 max-w-16 opacity-70" />
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />;
}

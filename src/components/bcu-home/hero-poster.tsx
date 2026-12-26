"use client";

import { useEffect, useRef } from "react";

/** Hero photograph. If it fails to load, the broken-image glyph is hidden and the dark hero stays readable. */
export function HeroPoster({ srcSet, sizes }: { srcSet: string; sizes: string }) {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    // the error may have fired before hydration
    if (img && img.complete && !img.naturalWidth) img.style.visibility = "hidden";
  }, []);

  return (
    <div className="hero-poster">
      <picture>
        <source type="image/webp" srcSet={srcSet} sizes={sizes} />
        <img
          ref={imgRef}
          src="/media/hero/meeting-1536.jpg"
          width={1536}
          height={1024}
          alt="A person at a home desk on a group video call, with a dozen participants on the monitor in front of them"
          fetchPriority="high"
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.visibility = "hidden";
          }}
        />
      </picture>
    </div>
  );
}

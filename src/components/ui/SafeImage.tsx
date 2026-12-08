"use client";

import { useCallback, useState } from "react";
import Image, { type ImageProps } from "next/image";
import { Cpu } from "lucide-react";

/** next/image with a quiet fallback tile, so a missing photo never breaks the layout. */
export default function SafeImage({ alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  // Catches images that failed before React attached onError.
  const checkLoaded = useCallback((img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div role="img" aria-label={alt} className="grid h-full w-full place-items-center bg-mist text-steel">
        <Cpu size={40} strokeWidth={1.25} aria-hidden />
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      {...props}
      onError={() => setFailed(true)}
      ref={checkLoaded}
    />
  );
}

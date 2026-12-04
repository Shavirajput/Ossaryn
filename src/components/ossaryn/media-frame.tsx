import { useState } from "react";
import { Leaf } from "lucide-react";

import { cn } from "@/lib/utils";

type MediaFrameProps = {
  src: string;
  alt: string;
  fallbackTitle: string;
  aspectClassName?: string;
  imgClassName?: string;
  className?: string;
  priority?: boolean;
};

export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  aspectClassName = "aspect-[4/3]",
  imgClassName,
  className,
  priority = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-stone-wash", aspectClassName, className)}>
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-sage-wash/70 px-6 text-center text-forest"
        >
          <Leaf className="h-7 w-7 opacity-70" aria-hidden="true" />
          <span className="font-display text-sm font-semibold tracking-wide">{fallbackTitle}</span>
          <span className="text-xs text-muted-foreground">Illustrative concept visual</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : undefined}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={cn("h-full w-full object-cover object-center", imgClassName)}
        />
      )}
    </div>
  );
}

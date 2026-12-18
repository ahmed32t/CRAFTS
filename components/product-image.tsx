"use client";

import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Renders a product image with a graceful placeholder fallback when the URL
 * is missing or fails to load.
 */
export function ProductImage({
  src,
  alt,
  className,
  fallbackText = "No image",
  loading,
}: {
  src: string | null | undefined;
  alt: string;
  className?: string;
  fallbackText?: string;
  loading?: "lazy" | "eager";
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={cn(
          "flex h-full w-full flex-col items-center justify-center gap-1 bg-muted text-muted-foreground",
          className,
        )}
      >
        <ImageOff className="h-5 w-5 opacity-50" />
        <span className="text-[11px] font-medium">{fallbackText}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- remote images from seed/Storage
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

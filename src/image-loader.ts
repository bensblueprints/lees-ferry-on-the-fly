"use client";

import type { ImageLoaderProps } from "next/image";

// The static export has no /_next/image server. Build only the variants
// referenced by the exported pages. Keep the original social image URLs.
export default function imageLoader({ src, width }: ImageLoaderProps) {
  if (process.env.NODE_ENV === "development" || !/^\/images\/[\w./-]+\.(png|jpe?g|webp)$/i.test(src)) return src;
  return `/responsive${src}.${width}.webp`;
}

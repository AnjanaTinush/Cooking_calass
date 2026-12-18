"use client";

import type { ImageLoaderProps } from "next/image";
import imageManifest from "@/data/responsive-images.json";

const images: Record<string, {
  width: number;
  hash: string;
  variantWidths: number[];
}> = imageManifest;

export default function imageLoader({ src, width }: ImageLoaderProps) {
  const image = images[src];

  if (!image) return src;

  // Choose a generated size, or the original at its native resolution.
  const selectedWidth = image.variantWidths.find((size) => size >= width) ?? image.width;
  if (selectedWidth === image.width) {
    return `${src}?w=${selectedWidth}&v=${image.hash}`;
  }

  return `/images/responsive/${image.hash}-${selectedWidth}.webp`;
}

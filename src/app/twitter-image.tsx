import { ImageResponse } from "next/og";
import { OgShareCard } from "@/lib/og-share-card";

export const runtime = "edge";

export const alt =
  "ShelfReel — One product. Every channel. 90 seconds.";

export const size = { width: 1200, height: 630 };

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<OgShareCard />, {
    ...size,
  });
}

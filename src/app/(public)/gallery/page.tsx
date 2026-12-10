import type { Metadata } from "next";

import { GalleryBoard } from "@/components/gallery/GalleryBoard";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos and moments from events hosted by the CoRE community.",
};

export default function GalleryPage() {
  return <GalleryBoard />;
}

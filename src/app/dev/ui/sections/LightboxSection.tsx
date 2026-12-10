"use client";

import { useState } from "react";

import { Lightbox } from "@/components/gallery/Lightbox";
import { galleryDemoItems } from "@/components/gallery/gallery-fixtures";
import { Button } from "@/components/ui/button";

export function LightboxSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="gallery-lightbox" className="space-y-6">
      <h2 className="text-xl font-semibold">Gallery Lightbox</h2>
      <p className="text-sm text-fg3">
        Check the first and last photo controls, arrow keys, and touch swipe.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={() => setActiveIndex(0)}>
          Open first photo
        </Button>
        <Button variant="secondary" onClick={() => setActiveIndex(galleryDemoItems.length - 1)}>
          Open last photo
        </Button>
      </div>
      <Lightbox
        items={galleryDemoItems}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
      />
    </section>
  );
}

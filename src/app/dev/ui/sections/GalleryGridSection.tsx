"use client";

import { useState } from "react";
import { Images } from "lucide-react";

import { GalleryGrid, GalleryGridSkeleton } from "@/components/gallery/GalleryGrid";
import { Lightbox } from "@/components/gallery/Lightbox";
import { galleryDemoItems } from "@/components/gallery/gallery-fixtures";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/ErrorState";

export function GalleryGridSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [retryRequested, setRetryRequested] = useState(false);

  return (
    <section id="gallery-grid" className="space-y-6">
      <h2 className="text-xl font-semibold">GalleryGrid</h2>
      <p className="text-sm text-fg3">
        Five photos across two albums, including the missing-alt fallback.
      </p>
      <GalleryGrid items={galleryDemoItems} onSelect={setActiveIndex} />
      <div className="grid gap-6 border-t border-div pt-6 lg:grid-cols-3">
        <div className="space-y-3">
          <h3 className="font-semibold">Loading state</h3>
          <GalleryGridSkeleton />
        </div>
        <div className="space-y-3">
          <h3 className="font-semibold">Empty state</h3>
          <EmptyState
            icon={Images}
            title="No photos yet"
            description="No photos yet. Check back after our next event."
          />
        </div>
        <div className="space-y-3">
          <h3 className="font-semibold">Error state</h3>
          <ErrorState
            title="Unable to load gallery"
            description="Photos could not be loaded. Please try again."
            onRetry={() => setRetryRequested(true)}
          />
          {retryRequested && (
            <p role="status" className="text-center text-sm text-fg3">
              Retry action triggered.
            </p>
          )}
        </div>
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

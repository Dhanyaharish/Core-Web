"use client";

import Link from "next/link";

import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { getGalleryAlt, type GalleryItem } from "@/types/gallery";

interface GalleryGridProps {
  items: GalleryItem[];
  onSelect: (index: number, trigger: HTMLButtonElement) => void;
}

interface AlbumGroup {
  title: string;
  items: { item: GalleryItem; index: number }[];
  event?: GalleryItem["event"];
}

function groupByAlbum(items: GalleryItem[]): AlbumGroup[] {
  const groups = new Map<string, AlbumGroup>();

  items.forEach((item, index) => {
    const title = item.album?.trim() || "CoRE";
    let group = groups.get(title);

    if (!group) {
      group = { title, items: [], event: item.event };
      groups.set(title, group);
    } else if (!group.event && item.event) {
      group.event = item.event;
    }

    group.items.push({ item, index });
  });

  return Array.from(groups.values());
}

export function GalleryGrid({ items, onSelect }: GalleryGridProps) {
  return (
    <div className="space-y-12">
      {groupByAlbum(items).map((group) => (
        <section key={group.title} aria-label={`${group.title} album`}>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-div pb-3">
            <div>
              <h2 className="text-xl font-semibold text-fg">{group.title}</h2>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-fg3">
                {group.items.length} {group.items.length === 1 ? "photo" : "photos"}
              </p>
            </div>
            {group.event && (
              <Link
                href={`/events?event=${encodeURIComponent(group.event.slug)}`}
                className="inline-flex min-h-11 items-center text-sm text-fg2 underline-offset-4 hover:text-fg hover:underline"
              >
                {group.event.title}
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {group.items.map(({ item, index }, photoIndex) => (
              <figure key={item.id} className="min-w-0">
                <button
                  type="button"
                  className="gallery-photo-trigger block w-full text-left focus-visible:rounded-sm"
                  aria-label={`View ${getGalleryAlt(item, photoIndex)}`}
                  onClick={(event) => onSelect(index, event.currentTarget)}
                >
                  <PhotoSlot
                    aspect="16:9"
                    src={item.thumbUrl || item.url}
                    alt={getGalleryAlt(item, photoIndex)}
                    className="gallery-photo-slot"
                  />
                </button>
                {item.caption && (
                  <figcaption className="mt-2 text-sm text-fg2">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function GalleryGridSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading gallery photos"
      className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <div
          key={index}
          className="aspect-video animate-pulse border border-line bg-bg2"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

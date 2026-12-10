"use client";

import * as React from "react";
import { Images } from "lucide-react";

import { GalleryGrid, GalleryGridSkeleton } from "@/components/gallery/GalleryGrid";
import { Lightbox } from "@/components/gallery/Lightbox";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/ErrorState";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type {
  GalleryAlbumDetail,
  GalleryAlbumSummary,
  GalleryItem,
} from "@/types/gallery";

interface GalleryListResponse {
  items: GalleryAlbumSummary[];
  pagination: {
    hasMore: boolean;
    nextCursor: string | null;
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

async function fetchApiData<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  const result: unknown = await response.json();

  if (!response.ok || !isRecord(result) || result.ok !== true || !("data" in result)) {
    throw new Error(`Gallery request failed (${response.status})`);
  }

  return result.data as T;
}

async function fetchAlbums(signal: AbortSignal): Promise<GalleryAlbumSummary[]> {
  const albums: GalleryAlbumSummary[] = [];
  const seenCursors = new Set<string>();
  let cursor: string | null = null;

  do {
    const params = new URLSearchParams({ limit: "50" });
    if (cursor) params.set("cursor", cursor);

    const page = await fetchApiData<GalleryListResponse>(
      `/api/gallery?${params.toString()}`,
      signal,
    );

    if (!Array.isArray(page.items) || typeof page.pagination?.hasMore !== "boolean") {
      throw new Error("Gallery API returned an invalid album list");
    }

    albums.push(...page.items);
    const nextCursor = page.pagination.nextCursor;

    if (!page.pagination.hasMore) break;
    if (
      typeof nextCursor !== "string" ||
      nextCursor.length === 0 ||
      seenCursors.has(nextCursor)
    ) {
      throw new Error("Gallery API returned invalid pagination");
    }

    seenCursors.add(nextCursor);
    cursor = nextCursor;
  } while (true);

  return albums;
}

async function fetchGalleryItems(signal: AbortSignal): Promise<GalleryItem[]> {
  const albums = await fetchAlbums(signal);
  const albumsWithPhotos = albums.filter((album) => album.photoCount > 0);
  const items: GalleryItem[] = [];

  for (let offset = 0; offset < albumsWithPhotos.length; offset += 6) {
    const batch = albumsWithPhotos.slice(offset, offset + 6);
    const details = await Promise.all(
      batch.map((album) =>
        fetchApiData<GalleryAlbumDetail>(
          `/api/gallery/${encodeURIComponent(album.id)}`,
          signal,
        ),
      ),
    );

    details.forEach((album) => {
      if (!Array.isArray(album.media)) {
        throw new Error("Gallery API returned invalid album media");
      }

      album.media.forEach((media, index) => {
        items.push({
          id: media.id,
          url: media.url,
          thumbUrl: media.thumbnailUrl ?? undefined,
          alt: media.altText?.trim() || `${album.title || "CoRE"} photo ${index + 1}`,
          caption: media.caption,
          album: album.title,
          event: album.event,
        });
      });
    });
  }

  return items;
}

export function GalleryBoard() {
  const [items, setItems] = React.useState<GalleryItem[]>([]);
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);
  const [retry, setRetry] = React.useState(0);

  React.useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);

    fetchGalleryItems(controller.signal)
      .then(setItems)
      .catch((fetchError: unknown) => {
        if (controller.signal.aborted) return;
        console.error("[GalleryBoard] Error fetching gallery:", fetchError);
        setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [retry]);

  if (loading) {
    return (
      <section className="mx-auto w-full max-w-7xl min-w-0 space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeader
          keyword="GALLERY"
          descriptor="moments worth remembering"
          description="A look back at the people, projects, and events that bring CoRE together."
          as="h1"
        />
        <GalleryGridSkeleton />
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-7xl min-w-0 space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        keyword="GALLERY"
        descriptor="moments worth remembering"
        description="A look back at the people, projects, and events that bring CoRE together."
        as="h1"
      />

      {error ? (
        <ErrorState
          title="Unable to load gallery"
          description="Photos could not be loaded. Please try again."
          onRetry={() => setRetry((current) => current + 1)}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon={Images}
          title="No photos yet"
          description="No photos yet. Check back after our next event."
        />
      ) : (
        <GalleryGrid
          items={items}
          onSelect={(index, trigger) => {
            trigger.focus({ preventScroll: true });
            setActiveIndex(index);
          }}
        />
      )}

      <Lightbox
        items={items}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
      />
    </section>
  );
}

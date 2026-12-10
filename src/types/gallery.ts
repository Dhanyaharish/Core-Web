export interface GalleryItem {
  id: string;
  url: string;
  thumbUrl?: string;
  alt?: string | null;
  caption?: string | null;
  album?: string;
  event?: { slug: string; title: string };
}

export interface GalleryAlbumSummary {
  id: string;
  title: string;
  photoCount: number;
  event?: { slug: string; title: string };
}

export interface GalleryAlbumDetail extends GalleryAlbumSummary {
  media: {
    id: string;
    url: string;
    thumbnailUrl: string | null;
    caption: string | null;
    altText: string | null;
  }[];
}

export function getGalleryAlt(item: GalleryItem, index: number): string {
  return item.alt?.trim() || `${item.album?.trim() || "CoRE"} photo ${index + 1}`;
}

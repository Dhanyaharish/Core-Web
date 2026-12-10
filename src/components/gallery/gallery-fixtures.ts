import type { GalleryItem } from "@/types/gallery";

export const galleryDemoItems: GalleryItem[] = [
  {
    id: "gallery-demo-1",
    url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=85",
    thumbUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    alt: "CoRE members collaborating around a table",
    caption: "Building together",
    album: "Community workshop",
    event: { slug: "community-workshop", title: "Community workshop" },
  },
  {
    id: "gallery-demo-2",
    url: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=85",
    thumbUrl: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80",
    alt: "A team working together in a bright room",
    caption: "Ideas in motion",
    album: "Community workshop",
  },
  {
    id: "gallery-demo-3",
    url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600&q=85",
    alt: "",
    album: "Community workshop",
  },
  {
    id: "gallery-demo-4",
    url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=85",
    alt: "Laptop and notes on a workshop table",
    caption: "A day of making",
    album: "Hackathon",
    event: { slug: "core-hackathon", title: "CoRE Hackathon" },
  },
  {
    id: "gallery-demo-5",
    url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1600&q=85",
    alt: "Students gathered for a campus event",
    caption: "Until next time",
    album: "Hackathon",
  },
];

import { GalleryGridSkeleton } from "@/components/gallery/GalleryGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function GalleryLoading() {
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

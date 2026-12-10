import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galleryDemoItems } from "@/components/gallery/gallery-fixtures";

describe("GalleryGrid", () => {
  it("groups photos by album and uses album-based alt text when missing", () => {
    const html = renderToStaticMarkup(
      createElement(GalleryGrid, {
        items: galleryDemoItems,
        onSelect: () => undefined,
      }),
    );

    expect(html.match(/Community workshop album/g)).toHaveLength(1);
    expect(html.match(/Hackathon album/g)).toHaveLength(1);
    expect(html).toContain('alt="Community workshop photo 3"');
  });

  it("uses the CoRE fallback when the photo has no album or alt text", () => {
    const html = renderToStaticMarkup(
      createElement(GalleryGrid, {
        items: [{ id: "missing", url: "/photo.jpg" }],
        onSelect: () => undefined,
      }),
    );

    expect(html).toContain('alt="CoRE photo 1"');
  });
});

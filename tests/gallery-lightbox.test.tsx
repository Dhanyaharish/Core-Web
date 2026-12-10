// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Lightbox } from "@/components/gallery/Lightbox";
import { galleryDemoItems } from "@/components/gallery/gallery-fixtures";

afterEach(cleanup);

describe("Lightbox", () => {
  it("supports arrow-key navigation and disables controls at the ends", () => {
    const onIndexChange = vi.fn();
    const onClose = vi.fn();

    const { rerender } = render(
      <Lightbox
        items={galleryDemoItems}
        index={0}
        onClose={onClose}
        onIndexChange={onIndexChange}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Previous photo" }).hasAttribute("disabled"),
    ).toBe(true);
    expect(screen.getByText("1 / 5")).toBeTruthy();

    fireEvent.keyDown(document, { key: "ArrowRight" });
    expect(onIndexChange).toHaveBeenCalledWith(1);

    rerender(
      <Lightbox
        items={galleryDemoItems}
        index={galleryDemoItems.length - 1}
        onClose={onClose}
        onIndexChange={onIndexChange}
      />,
    );
    expect(
      screen.getByRole("button", { name: "Next photo" }).hasAttribute("disabled"),
    ).toBe(true);

    fireEvent.keyDown(document, { key: "ArrowRight" });
    expect(onIndexChange).toHaveBeenCalledTimes(1);
  });

  it("navigates to the adjacent photo on a horizontal swipe", () => {
    const onIndexChange = vi.fn();
    render(
      <Lightbox
        items={galleryDemoItems}
        index={1}
        onClose={() => undefined}
        onIndexChange={onIndexChange}
      />,
    );

    const image = screen.getByRole("img", {
      name: "A team working together in a bright room",
    });
    const swipeArea = image.parentElement?.parentElement;
    if (!swipeArea) throw new Error("Lightbox swipe area not found");

    fireEvent.touchStart(swipeArea, { changedTouches: [{ clientX: 160 }] });
    fireEvent.touchEnd(swipeArea, { changedTouches: [{ clientX: 80 }] });

    expect(onIndexChange).toHaveBeenCalledWith(2);
  });
});

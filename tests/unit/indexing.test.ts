import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { pageMetadata, pageSlugs, unlistedSlugs } from "@/content/site";

describe("search indexing of info-site pages", () => {
  const urls = sitemap().map((entry) => new URL(entry.url).pathname);

  it("keeps the draft terms and placeholder status page out of search", () => {
    for (const slug of ["terms", "status"] as const) {
      expect(unlistedSlugs).toContain(slug);
      expect(urls).not.toContain(`/${slug}`);
      expect(pageMetadata(slug).robots).toEqual({ index: false, follow: true });
    }
  });

  it("lists every other page in the sitemap and leaves it indexable", () => {
    for (const slug of pageSlugs.filter((s) => !unlistedSlugs.includes(s))) {
      expect(urls).toContain(`/${slug}`);
      expect(pageMetadata(slug).robots).toBeUndefined();
    }
  });
});

describe("link previews of info-site pages", () => {
  it.each(pageSlugs)("/%s has its own title and the preview image", (slug) => {
    const { openGraph, twitter } = pageMetadata(slug);
    expect(openGraph?.images).toEqual([expect.objectContaining({ url: "/opengraph-image" })]);
    expect(twitter?.images).toEqual(["/opengraph-image"]);
    expect(twitter?.title).toBe(openGraph?.title);
  });
});

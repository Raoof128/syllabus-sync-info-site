import { readFileSync } from "node:fs";

import { expect, it } from "vitest";

// Without the cache every visit re-renders the page and bursts return 503s.
it("serves prerendered pages from the static cache", () => {
  const config = readFileSync("open-next.config.ts", "utf8");
  expect(config).toContain("incrementalCache: staticAssetsIncrementalCache");
  expect(config).toContain("enableCacheInterception: true");
});

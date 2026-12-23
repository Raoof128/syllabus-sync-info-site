import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is prerendered (only /api/contact is dynamic), so pages are served
// from the build's static cache. Without it they are re-rendered on every visit,
// which returned 503s under a burst of page prefetches. The cache is uploaded by
// `opennextjs-cloudflare deploy` (`npm run cf:deploy`).
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});

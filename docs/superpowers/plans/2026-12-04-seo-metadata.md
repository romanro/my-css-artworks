# SEO Metadata Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Give every public portfolio page accurate search metadata, social cards, structured data, and discovery URLs.

**Architecture:** Use Next.js server metadata exports and metadata routes. Shared site constants and focused utilities supply absolute URLs and structured data; the existing artwork registry remains the artwork source of truth. Generate PNG sharing images with ImageResponse using existing previews.

**Tech Stack:** Installed Next.js 16, React, TypeScript, Yarn, Node native tests; no new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-04-seo-metadata-design.md`

## Global Constraints

- Canonical origin: `https://my-css-artworks.vercel.app`.
- Keep English as the existing site language and use the installed Next.js Metadata API.
- Do not change the artwork animations or introduce an SEO dependency.
- Generate deterministic 1200 × 630 PNG cards.
- Do not fabricate last-modified dates, social handles, or publication dates.
- Preserve existing unrelated changes. No deployment or Search Console submission.
- Follow component-per-folder organization; keep utilities separate. Use four spaces, single quotes, semicolons.

## Review Focus

- Query strings and preview hosts must never leak into canonical URLs (Task 1 and Task 5).
- A newly registered artwork must appear in metadata, sitemap, and structured data without a second manual list (Tasks 2–4).
- Unknown artwork IDs must retain 404 behavior, including image routes (Tasks 2–3 and Task 5).
- JSON-LD containing HTML-like text must remain safe and parseable (Task 4).
- Missing assets and social-image inheritance must not produce broken or incorrect cards (Tasks 3 and 5).

## Task 1: Shared metadata foundation

**Files:** Create `src/consts/site.consts.ts`, `src/utils/metadata.utils.ts`, `tests/metadata.test.mjs`; modify `src/consts/rootMetadata.consts.ts`, `src/app/layout.tsx`.

**Interfaces:** Export `SITE_ORIGIN`, `SITE_NAME`, `AUTHOR_NAME`; `canonicalUrl(path: string): string`; `isIndexableDeployment(environment: string | undefined): boolean`; `createPageMetadata(input: { title: string; description: string; path: string; imagePath?: string; imageAlt?: string; noIndex?: boolean }): Metadata`. Environment policy: only `VERCEL_ENV=production` is indexable; local and preview builds are noindex. Production canonical origin is fixed in every environment.

- [ ] Write helper tests: `/about?skyDemo=1` resolves to `https://my-css-artworks.vercel.app/about`; `/` resolves to the origin root; preview/undefined deployment is false and production is true; supplied title/description/image are consistent across standard, OG, and Twitter fields.
- [ ] Run `node --test tests/metadata.test.mjs` and verify failure before implementation.
- [ ] Implement constants and helpers. Set root metadataBase, title default/template, concise description, author, manifest, default social image, and environment robots. Avoid repeating brand suffixes in child titles. Replace stale domain references in metadata and remove manual viewport/manifest head tags in favor of Next metadata conventions.
- [ ] Run helper tests and `yarn lint`; expect success. Keep Node-imported pure utilities free of runtime alias imports unsupported by the native runner.

## Task 2: Route-specific metadata and artwork copy

**Files:** Modify `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/artworks/page.tsx`, `src/app/artworks/[id]/page.tsx`, `src/app/contact/page.tsx`, `src/consts/artworks.consts.ts`.

**Interfaces:** Reuse Task 1 metadata helper and existing `getArtworkById(id)`; artwork `generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata>` resolves the same registry record as page rendering.

- [ ] Export static metadata for Home, About, Gallery, Contact using the approved title table. Contact is always noindex, follow. Home title is absolute to avoid applying the suffix twice.
- [ ] Generate artwork metadata from registry name/description and its own sharing-image path; unknown IDs call notFound. Improve Crossbones/Sunset descriptions with factual English copy used by both visible content and metadata.
- [ ] Check local rendered Home, About, Gallery, both artworks, Contact, and unknown artwork: unique titles/descriptions, correct canonical paths, Contact noindex, unknown 404. Final production checks repeat in Task 5.

## Task 3: Social cards and valid icons

**Files:** Create `src/components/SocialCard/SocialCard.tsx`, `src/app/opengraph-image.tsx`, `src/app/artworks/[id]/opengraph-image.tsx`, `src/app/icon.tsx`, `src/app/apple-icon.tsx`, `src/app/manifest.ts`; remove superseded `public/manifest.json` once references migrate.

**Interfaces:** `SocialCard({ title, previewDataUrl? }: { title: string; previewDataUrl?: string })` returns ImageResponse-compatible JSX. Root/artwork image routes export size `{ width: 1200, height: 630 }`, contentType `image/png`, and appropriate alt metadata. Artwork handler consumes async id params and registry data. Icons use a simple branded A monogram, sized 192/512 via generateImageMetadata for icon, and 180 for apple-icon; manifest references actual generated icon URLs.

- [ ] Build a shared dark-blue card with brand, artwork title when applicable, and Roman Rozanov credit. Embed local preview PNG bytes as data URLs; contain the artwork without cropping. Use ImageResponse and local assets, without remote network requests. Unknown artwork image returns 404; missing optional preview falls back to branded text card.
- [ ] Wire explicit matching OG/Twitter image URLs per route; default image on static pages, artwork image on detail pages. Verify file-based metadata inheritance does not override detail images. Export descriptive alt text.
- [ ] Replace broken manifest icon references with working generated assets; retain standalone display, language, scope, and theme settings. Existing favicon remains.
- [ ] Fetch root and both artwork cards; verify HTTP 200, PNG content type, 1200 × 630 dimensions. Fetch unknown artwork card and expect 404. Fetch manifest and each referenced icon and expect 200 and matching dimensions. Visually inspect all cards for readable text and uncropped artwork.

## Task 4: Structured data and crawl discovery

**Files:** Create `src/utils/structured-data.utils.ts`, `src/components/StructuredData/StructuredData.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `tests/structured-data.test.mjs`; modify root layout, About, Gallery, artwork pages.

**Interfaces:** `serializeJsonLd(value: unknown): string`; `createSiteGraph(): object`; `createProfileGraph(): object`; `createGalleryGraph(artworks: readonly Artwork[]): object`; `createArtworkGraph(artwork: Artwork): object`. `StructuredData({ data }: { data: unknown })` emits one safe application/ld+json script. Discovery routes consume constants and the registry directly.

- [ ] Add tests asserting serialized `</script>` contains no literal `<` and round-trips JSON; author references use the same absolute Person @id; gallery item count and URLs follow a supplied fixture list; artwork URL/name/image match its registry record.
- [ ] Run new tests and confirm failure, then implement serialization with `<` escaped as `\u003c`, graph builders, and server script component. Root emits WebSite/Person; About ProfilePage; Gallery CollectionPage/ItemList; detail VisualArtwork. Avoid repeating root graph on each page and omit absent optional images.
- [ ] Add sitemap containing `/`, `/about`, `/artworks`, and all supported artwork URLs, excluding Contact/query variants and invented lastmod. Add robots allowing production crawl with canonical sitemap URL; nonproduction disallows crawl as an additional guard alongside noindex.
- [ ] Run tests; fetch rendered JSON-LD and parse it; fetch sitemap/robots and compare route coverage to registry. Verify a fixture added to the gallery builder requires no manual URL list.

## Task 5: Production verification and review

**Files:** Create `scripts/verify-seo.mjs` (read-only HTTP verification); update this plan with results.

- [ ] Implement a verifier taking a base URL argument, fetching all public routes with a crawler user-agent, checking resolved title/description, single expected canonical, OG/Twitter URLs, parseable JSON-LD and expected types, Contact noindex, unknown artwork 404, sitemap coverage, robots, manifest/icon responses, and card PNG dimensions. Include `/?skyDemo=1` and `/artworks/sunset?skyDemo=1` canonical checks. Fail with route-specific diagnostics.
- [ ] Run `node --test tests/*.test.mjs`, `yarn lint`, `git diff --check`, and `yarn build`. If the known local Turbopack port-binding failure recurs, record it and run `yarn build --webpack`.
- [ ] Start the verified production build on an available local port using `yarn start -p 3100`, then run `node scripts/verify-seo.mjs http://localhost:3100`. Local builds must be noindex. Verify production robots policy through helper tests and, when feasible, a separate build with `VERCEL_ENV=production`; never deploy as part of verification.
- [ ] Visually inspect cards, mobile gallery, and artwork navigation; ensure SEO work has not affected sky/demo behavior. Obtain one independent final code review if execution workflow permits it, address concrete findings, and record verification evidence.
- [ ] Report completed changes and any remaining environment limits. Do not commit unrelated work, push, or deploy automatically; leave changes reviewable in the current workspace.

## Self-review

All design sections map to Tasks 1–5. Shared metadata helpers own canonical and robots policy; route exports own page copy; social image routes own image generation; structured data utilities own schema and safe serialization; the registry owns artwork discovery. Existing Node tests remain in place. Deployment and Search Console access are explicitly deferred.

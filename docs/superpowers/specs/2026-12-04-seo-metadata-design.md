# SEO metadata design

Status: approved by the user. Scope: complete setup selected by the user.

## Intent and constraints

Make the CSS art portfolio understandable to search engines and give shared links accurate titles, descriptions, and images. The canonical origin is https://my-css-artworks.vercel.app. Keep English as the existing site language and use the installed Next.js Metadata API. Do not change the artwork animations or introduce an SEO dependency.

## Approaches

- Essentials: page titles/descriptions, canonical URLs, sitemap, and robots rules. Smallest scope, without complete social previews or structured data.
- Complete setup (user selected): essentials plus artwork-specific Open Graph/Twitter cards and structured data for the author, website, gallery, and artworks.

## Metadata and content

Keep the site origin, brand, and author in shared constants. Use a shared metadata utility for consistent page URLs and social fields. Static pages export static metadata; artwork pages generate metadata from the existing artwork registry, with the same not-found behavior as the page.

Use a root title template, concise English descriptions, and explicit per-page canonical URLs. Set metadataBase to the confirmed origin. Query parameters, including skyDemo, do not appear in canonical or social URLs. Replace the stale antifreez-art.com URL and the missing icon social image. Remove the manually duplicated viewport tag and use Next.js conventions. Check manifest/icon references and repair broken references using existing or locally generated assets.

Proposed titles:

| Route | Title |
| --- | --- |
| / | Antifreez CSS Art — Pure CSS Illustrations & Animations |
| /about | About Roman Rozanov \| Antifreez CSS Art |
| /artworks | CSS Art Gallery \| Antifreez CSS Art |
| /artworks/crossbones | Crossbones — Pure CSS Art \| Antifreez CSS Art |
| /artworks/sunset | Sunset — Pure CSS Art \| Antifreez CSS Art |

Improve the two short artwork descriptions in the registry so visible descriptions and metadata describe the same work. Avoid unsupported claims, publication dates, or social handles.

## Social cards

Generate deterministic 1200 × 630 PNG cards with Next.js ImageResponse: one branded default card and a card for each artwork using its existing preview, name, and author credit. Use the same image URLs for Open Graph and Twitter summary_large_image, with descriptive image alt text. Keep the full artwork preview visible using contain sizing. Cards are independent of location, real-time sky, and demo settings.

## Structured data

Render server-side JSON-LD with stable absolute @id values: WebSite and Person for the site/author, ProfilePage on About, CollectionPage with an ItemList on Gallery, and VisualArtwork on each artwork page linked to the author and existing preview. Only describe information actually present on the site. Escape serialized JSON safely. Structured data provides machine-readable context; rich search results are not guaranteed.

## Indexing

Add sitemap.ts containing Home, About, Gallery, and every registered artwork. Do not fabricate last-modified dates. Add robots.ts allowing production public routes and pointing to the canonical sitemap. Keep the unfinished Contact route accessible with noindex, follow and exclude it from the sitemap. Unknown artworks retain a genuine 404. Demo URLs canonicalize to the underlying page. Nonproduction deployments should emit noindex using the deployment environment, while all canonical URLs retain the production origin.

## Validation and boundaries

Run lint, production build, and existing tests. Check rendered HTML for each route and a demo URL: title, description, canonical, Open Graph/Twitter fields, valid JSON-LD, and index rules. Fetch sitemap, robots, icons, and generated cards; verify response types, dimensions, and card appearance. Check an unknown artwork returns 404. Ensure metadata and sitemap automatically cover newly registered artworks.

Search Console submission and deployment are follow-up operations requiring access; they are not part of this implementation. Content expansion, translations, analytics, and ranking guarantees are outside scope.

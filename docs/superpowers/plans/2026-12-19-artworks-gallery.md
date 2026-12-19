# Exhibition Gallery Implementation Plan

> For agentic workers, use executing-plans to implement each task.

**Goal** Show the finished work immediately on desktop and mobile.

**Architecture** Filter the artwork registry for the gallery and its structured data. Render the introduction on the server and keep responsive presentation in Sass modules.

**Tech Stack** Next.js, React, TypeScript and Sass.

**Spec** [Gallery design](../specs/2026-12-19-artworks-gallery-design.md)

## Global constraints

Preserve the shared sky, fixed navigation and direct URLs. Use “Artworks” and “Every piece is drawn with HTML and CSS.”

## Tasks

- [x] Check the current markup for Sunset. Add GalleryArtworks in artworks.consts.ts, update the gallery metadata and page, and remove ArtworkPageText.
- [x] Update ArtworksGallery and GalleryItem modules for one centered card, two columns at 768px, persistent captions and accessible links.
- [x] Check mobile and desktop layouts, multiple cards, keyboard focus, reduced motion, both sky tones, JSON-LD and direct routes. Run Yarn lint and production build.

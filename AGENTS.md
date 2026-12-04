# Repository Guidelines

## Project Structure & Module Organization

This is a Next.js 15 App Router gallery built with React, TypeScript, Tailwind CSS, and Sass. Routes and global layout live in `src/app/`; reusable UI lives in `src/components/`. Keep artwork components in `src/artwork-components/<Name>/` with matching `<Name>.tsx`, `<Name>.module.scss`, and optional `_variables.scss` files. Shared models, constants, utilities, and theme styles live in their respective `src/` directories. Static previews belong in `public/previews/`; local fonts live in `src/app/fonts/`.

## Build, Test, and Development Commands

Use Yarn and preserve the committed `yarn.lock`.

- `yarn install` — install dependencies.
- `yarn dev` — start the development server at `http://localhost:3000`.
- `yarn build` — build for production and check TypeScript.
- `yarn start` — serve an existing production build.
- `yarn lint` — run the configured Next.js ESLint checks.

## Coding Style & Naming Conventions

Match nearby code: four-space indentation in TSX and SCSS, single-quoted TypeScript strings, and semicolons. Use PascalCase for component files and directories, and descriptive names for utilities. Prefer `@/` imports for shared source modules and relative imports for colocated styles. TypeScript uses strict checking. ESLint extends `next/core-web-vitals` and `next/typescript`; no separate formatter is configured. Combine class strings with `src/utils/cnames.ts` when appropriate.

## Adding Artworks

Keep artwork visuals in HTML/CSS. Add the artwork ID to `ArtworkId` in `src/models/artworks.models.ts`, register metadata in `src/consts/artworks.consts.ts`, and map the component in `ArtworkViewer.tsx`. Add its thumbnail under `public/previews/`. The `Seasun` component supplies the shared background rather than a gallery entry.

## Testing Guidelines

There is no automated test suite, test naming convention, or coverage threshold. Run `yarn lint` and `yarn build`, then manually check the gallery, artwork navigation, responsive layouts, and OS-driven dark mode. Check CSS animations and artwork positioning visually.

## Commit & Pull Request Guidelines

History favors short, imperative subjects such as “Fix …”, “Update …”, and “Add …”; occasional commits use a `chore:` prefix. Keep commits focused. Pull requests should describe the change, include validation results, link relevant issues, and provide screenshots for artwork or layout changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

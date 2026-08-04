<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Instructions & Landmines

## Spec-Driven Design (SDD) Workflow
* **Specs First**: The project follows strict Spec-Driven Design. Before writing or modifying any code for new features, you **must** document the design/spec in `/spec` (e.g., `/spec/feature.md`) and the implementation steps in `/spec-impl` (e.g., `/spec-impl/feature.md`).
* **Source of Truth**: The specification is the source of truth. Code is a consequence of the specification.

## Next.js 16/React 19 Constraints
* **Async Params**: The `params` and `searchParams` in layouts, pages, and route handlers are **Promises** and must be explicitly awaited (e.g., `const { slug } = await params;` or `const { id } = React.use(params);` in client components).
* **Global Props Helpers**: Use the globally available `LayoutProps<Route>` and `PageProps<Route>` types to automatically type layouts and pages. These types are generated on `next dev` or `next build` inside `.next/types/`.

## Styling (Tailwind CSS v4)
* **CSS-Only Config**: This project uses Tailwind CSS v4. **Do not create a `tailwind.config.js` file.**
* **Customization**: All Tailwind customization (theme values, colors, fonts) must be added directly in [app/globals.css](file:///Users/malak/Desktop/claudeCode/05/app/globals.css) using CSS variables inside `@theme inline` or CSS `@theme` rules.

## Landmines / Do Not Touch
* **app/templates/**: Contains reference HTML/JSX prototype mockups. **Do not edit these files directly.** They are only intended as design and structure references for porting functionality into the actual Next.js App Router structure.
* **ESLint Warnings**: ESLint will throw errors on `app/templates/` since they rely on global mock variables. Do not try to fix these errors by modifying the templates.

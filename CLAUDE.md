# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Ashion Clothes Shop: a responsive fashion e-commerce front end. React 19, Vite 7, React Router 7, plain JavaScript (JSX) and plain CSS. There is no backend. `README.md` is partly out of date (for example, it lists the cart as a future improvement), so trust the code.

## Commands

```bash
npm install       # install dependencies
npm run dev       # Vite dev server
npm run build     # production build to dist/
npm run preview   # serve the production build
npm run lint      # ESLint over the whole repo
npx eslint src/path/to/File.jsx   # lint one file
```

No test framework is set up, so there are no tests to run. Verify changes with lint, build and the dev server.

ESLint has no React plugin here, so it does not report an undefined JSX component, and it does report a component received as a destructured prop (`{ icon: Icon }`) as unused. Pass elements (`icon: <FiTruck />`) instead.

## Architecture

**Composition.** `src/main.jsx` wraps `App` in `BrowserRouter` → `CartProvider` → `WishlistProvider`. All routes are declared in `src/App.jsx`, along with `ScrollToTop`, which scrolls up on each pathname change. Home, Shop and ProductDetails are in the first download; every other page is loaded with `lazy` and preloaded once the browser is idle, so add new pages to `loaders` there.

There is no shared layout route. Each file in `src/Pages/` renders its own `Navbar`, `Footer`, sets its title with `usePageTitle` (`src/hooks`), and stacks section components from `src/components/`.

**Product data.** `src/mock/data.js` is the only product catalog. Components import `data` directly and filter it themselves:

- Home sections select by the flags `isNewProduct`, `isHotTrend`, `isBestSeller`, `isFeature`.
- Shop and the New Product tabs match the string field `categories` (`women`, `men`, `kids`, `accessories`, `cosmetic`).
- The search overlay (`components/SearchDialog`, opened from the navbar; there is no search route) matches on `title`.
- `ProductDetails` finds the product by `id` and shows a "not found" state for unknown ids. Adding from this page stores `selectedSize` and `selectedColor` on the cart item; adding from a product card does not.

`src/assets/info.jsx` is mostly commented-out legacy data; only `inst_images` is still exported.

**Cart and wishlist.** Each lives in `src/Contexts/<name>/`, split into context object, provider and `use...Context` hook (separate files keep React Fast Refresh working). Components use the hooks.

- State persists to `localStorage` under `cart_items` and `wishlist_items`. Entries are full copies of the product object, so edits to `data.js` do not reach items already stored. Photos are the exception: `ProductImage` looks them up in the catalog by `id`, because stored file addresses stop working after a deploy.
- `addToCart` does not check for duplicates. Every caller checks `isInCart` first and toggles between `addToCart` and `removeFromCart`; keep that pattern.
- The catalog's `quantity: 0` is replaced with `1` when an item is added.

**Shop page state.** `Shop_section` owns the filters (category, sizes, colors) and page number. `Option-Shop-page` is a controlled panel. The filter options and matching logic are in `Shop_section/shopFilters.js`; colors are matched by keyword against `details.colors`. `/shop?category=<key>` preselects a category (the home hero links this way).

**Images.** `vite-imagetools` makes AVIF and WebP copies in several widths at build time. Import a photo with one of the presets defined in `vite.config.js` (`?product`, `?tile`, `?photo`, `?hero`, `?banner`, `?logo`) and render it with `components/Picture`, passing `sizes` that match its real width on the page. Catalog photos are listed in `src/mock/productImages.js` and rendered with `components/ProductImage`, which also shows a blurred preview while loading. Use `priority` on at most one photo per page and `eager` only for photos visible on open; the rest load lazily.

The build also preloads the home hero photo. Its file and `sizes` live in `Hero_home/heroImage.js` and are shared by the component and `vite.config.js`; the build fails if the two stop matching.

**Caching.** `vercel.json` lets browsers keep `/assets/*` for a year. That is safe because Vite puts a content hash in those file names; files in `public/` have no hash and are not included.

**Not wired up.** The account, contact, coupon and checkout forms have no backend: they call `preventDefault` and show a "not connected yet" notice. `axios` is a dependency but nothing imports it, and nothing imports MUI any more.

## Conventions

- Styling is one plain CSS file per component, imported by that component. Global variables (colors, radii, `--page-width`, `--gutter`, `--section-space`) and the shared `.eyebrow`, `.pill-btn` (`.outline`, `.light`) and `.form-notice` classes are in `src/App.css`; use them instead of fixed values.
- The look is calm on purpose: black, red (`--red-color`) and the soft peach and pastels taken from the photos, sentence-case headings, no shadows, gradients or looping animations.
- Fonts (Montserrat, and Cookie for script accents) are served from the site itself through `@fontsource`; do not add Google Fonts links.
- Section headings use `components/SectionHead`; empty states use `components/EmptyText`.
- `components/Reveal` fades a whole lower section into view. Do not use it for single cards or for anything visible when the page opens, which would delay it. Keep motion behind `prefers-reduced-motion: no-preference`.
- Folder and file naming is mixed (`Shop_section`, `Cart-section`, `product_card`, `ShopPagination/index.jsx`). Match import paths to the on-disk casing exactly: Windows ignores case, Linux builds do not.
- Icons come from `react-icons`.

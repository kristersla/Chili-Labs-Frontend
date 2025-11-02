
# Chili Labs — Front‑end Developer Task

> Next.js 14 (App Router) + TypeScript + TailwindCSS + @testing-library/react

## Features

- Product list fetched from **dummyjson.com** (free public API).
- Search input with **debounce** — auto queries once user stops typing.
- Responsive grid/cards using Tailwind.
- Click a product → **details page** with name, price, category, description.
- **Pagination** (limit=12 per page).
- Basic **unit tests** with Testing Library + Vitest.

## Getting Started

```bash
pnpm i    # or npm i / yarn
pnpm dev  # open http://localhost:3000
```

## Notes / Skipped
- Design kept simple to focus on business requirements.
- No global state libs; simple client components and fetch.
- Added comments where behaviour is simplified.
- Attribution: public product data from https://dummyjson.com/products

## Tests

```bash
pnpm test        # run headless
pnpm test:ui     # run in watch mode
```

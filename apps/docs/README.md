# next-wow docs

Vite + React documentation site for the `next-wow` package.

## Develop

From the monorepo root:

```bash
pnpm install
pnpm build:pkg
pnpm dev:docs
```

## Build

```bash
pnpm build:docs
```

Output: `apps/docs/dist` (GitHub Pages base path `/next-wow/`).

## Deploy

Push to `main` — the GitHub Actions workflow publishes to Pages automatically.
Enable **Settings → Pages → Source: GitHub Actions** on the repository.

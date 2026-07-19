# next-wow

[![npm](https://img.shields.io/npm/v/next-wow.svg)](https://www.npmjs.com/package/next-wow)
[![docs](https://img.shields.io/badge/docs-GitHub%20Pages-3d9cf0)](https://flyeventsdubai-dev.github.io/next-wow/)

Modern scroll-triggered animations for React and Next.js — WOW.js reborn with IntersectionObserver and Animate.css v4.

## Packages

| Package | Description |
|---------|-------------|
| [`packages/next-wow`](./packages/next-wow) | Publishable npm package (`useWOW` + styles) |
| [`apps/docs`](./apps/docs) | Documentation & demo site (Vite + React) |

## Quick start (consumers)

```bash
npm i next-wow
```

```tsx
"use client" // Next.js App Router

import { useWOW } from "next-wow"
import "next-wow/styles.css"

export function AnimationProvider() {
  useWOW({ once: false })
  return null
}
```

```tsx
<div className="wow fadeInUp" data-wow-delay="0.2s">
  Hello
</div>
```

## Develop

```bash
pnpm install
pnpm build:pkg
pnpm dev:docs
```

## Docs

https://flyeventsdubai-dev.github.io/next-wow/

## License

MIT

# Helados — Claude Code Context

## Project Identity

Site built with **Astro.js** + **Tailwind CSS v4**. Static output with modern styling.

---

## Stack

| Layer | Tech |
|---|---|
| Framework | Astro.js v6.1.1 (static output) |
| Language | TypeScript |
| Styling | Tailwind CSS v4.2.2 |
| Package manager | pnpm |
| Node.js | >=22.12.0 |

---

## Dev Commands

```bash
pnpm dev        # localhost:4321
pnpm build      # → dist/
pnpm preview    # preview dist/
```

---

## File Structure

```
src/
  components/   # (empty)
  layouts/      # (empty)
  pages/        # (empty)
  styles/       # (empty)
astro.config.mjs      # Tailwind via Vite plugin
package.json
```

---

## Key Conventions

- **Static site only** — no SSR, no adapters, no API routes.
- **Tailwind v4** uses `@import "tailwindcss"` syntax (not v3 `@tailwind` directives).
- **pnpm only** — don't use npm or yarn.
- `dist/` is committed to repo.

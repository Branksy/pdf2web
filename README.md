# Responsible Investing in Conflict — digital edition

Prototype Astro site converting UNDP’s *Responsible Investing in Conflict-Affected Contexts* (2026) into a hybrid web edition: a sharp landing and “if you read only one thing” path, then the full nine-step HHRDD process with the LogiCore / Karantia scenario.

Not an official UNDP product. See the footer for attribution and the official PDF link.

## Stack

- Astro 5 (static) + SCSS
- React islands for role picker, stepper, search, contribution test, decision kit, triggers

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
npm run preview
```

## GitHub Pages

The site is a static Astro build. GitHub Actions publishes `dist/` to Pages at
`https://branksy.github.io/pdf2web/` after a push to `main`. Enable **Settings → Pages → Source: GitHub Actions** if the first workflow does not do so automatically.

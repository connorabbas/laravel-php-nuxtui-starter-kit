---
paths:
  - 'resources/js/**'
---

# JavaScript and TypeScript

## Import the generated named route helper
Import `route` from `@/utils/route` for named application routes. Do not use a global helper or edit the generated helper by hand. Keep signed and emailed URLs server-generated and avoid prefetching token-bearing links. Use `/` for home because `index` is excluded. Regenerate with `php artisan typescript:transform` after route signature changes.

## Organize frontend types
Put new handwritten named types in `resources/js/types/<domain>.d.ts` and import shared types from `@/types`. Use `App.Data.*` for generated contracts.

## Reuse installed utilities
Check existing helpers and `package.json` before writing utilities or relying on a transitive dependency. VueUse helpers that register cleanup need an active Vue effect scope or explicit cleanup. Ask before adding dependencies.

## Preserve Inertia SSR compatibility
Keep browser globals out of module scope and server-rendered setup. Start with deterministic state and initialize browser-only values after mount or in client-only handlers.

For frontend changes, use the same checks as CI: `npm run format:check`, `npm run lint`, `npm run build:ssr`, and `npm run typecheck`.

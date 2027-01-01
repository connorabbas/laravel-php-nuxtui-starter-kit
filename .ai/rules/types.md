---
paths:
  - 'resources/js/types/**'
---

# Types

## Organize handwritten types by domain
Keep shared vocabulary first in each domain file. Re-export handwritten domain modules from `types/index.d.ts` and consume them with `import type { ... } from '@/types'`.

## Maintain shared and generated contracts
Reserve `globals.d.ts` for global declarations and framework augmentation. Keep Inertia shared props and flash types aligned with the server. Never hand-edit generated declarations or the transformer manifest, or redeclare generated contracts; run `php artisan typescript:transform`.

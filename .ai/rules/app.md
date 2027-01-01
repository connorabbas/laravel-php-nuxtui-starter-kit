---
paths:
  - 'app/**'
---

# App

## Use typed objects between application layers
Use typed Data objects or value objects for internal structured payloads; do not pass associative arrays between application layers. Flat/list arrays are allowed when documented with generics, for example `array<int, FooData>`. Associative arrays are allowed only at framework boundaries that require them, such as `Inertia::render(...)` props, Form Request rules and messages, configuration maps, and validation maps.

## Delegate business logic and persistence to services
For new work, controllers, jobs, Artisan commands, and listeners delegate business logic and Eloquent queries, lazy-loading, and writes to services. Pass request-derived state explicitly as typed arguments or Data objects. Return Data objects or typed collections for structured results; use scalars or `void` when appropriate.

---
paths:
  - 'app/Services/**'
---

# Services

## Keep services focused on cohesive responsibilities
Organize services around cohesive use cases, lifecycle operations, or queries. Preserve transaction boundaries and reuse shared predicates. Group related methods without arbitrary size limits; avoid generic base services and repositories without a concrete need.

## Keep services independent of application entry points
Pass runtime inputs as typed arguments and inject collaborators through the constructor. Do not resolve container bindings inside methods or read the request, session, or current authenticated user. Move existing implicit reads to explicit arguments when touching affected services. Static configuration and infrastructure facades such as `DB`, `Cache`, `Mail`, `Event`, and `Log` are allowed.

Validate external input in Form Requests or standalone validators. Enforce business invariants and atomic state checks in services and report failures through domain exceptions that callers translate. Services must not render, redirect, flash, abort, or throw HTTP or validation exceptions.

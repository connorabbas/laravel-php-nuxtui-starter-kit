---
paths:
  - 'routes/**'
---

# Routes

## Follow Laravel resource routing conventions
Use Laravel resource route names and URI conventions, including nested and singleton resources where applicable.

## Regenerate typed named routes
After changing a named route's name, parameters, or signature, run `php artisan typescript:transform` and commit any changes to the generated artifacts. Keep the root `index` route excluded in `TypeScriptTransformerServiceProvider`: the current generator would produce `//` for it. Use `/` for frontend home navigation.

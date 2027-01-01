---
paths:
  - 'app/Http/Controllers/**'
---

# Controllers

## Keep controllers focused on HTTP transport
Read validated input, call a service, and return a response. Use only standard resource actions: `index`, `create`, `store`, `show`, `edit`, `update`, and `destroy`. Split distinct resources into separate controllers and extract helpers into services.

Inject collaborators via promoted constructor properties or action parameters. Do not instantiate or resolve services inside an action or access them through service facades.

## Transform structured Inertia props
Convert models and structured props to Data objects before passing them to `Inertia::render(...)`. Simple scalars and lists may remain in the prop map. For paginated props, follow the [Data rules](data.md#organize-data-objects-by-domain).

## Use Inertia flash and centralized error handling
Use `Inertia::flash('<color>_toast', ...)` for global toasts and `Inertia::flash('<color>_alert', ...)` for inline alerts. Colors are `success`, `info`, `warning`, and `error`; unknown colors fall back to `neutral`. Reserve `flash_*` session keys for Blade; do not use ad hoc Inertia props for notifications. Abort or throw for HTTP errors; `bootstrap/app.php` handles presentation.

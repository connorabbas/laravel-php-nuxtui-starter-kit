---
paths:
  - bootstrap/app.php
---

# Bootstrap

## Keep Inertia error presentation centralized
Configure status-specific details and icons in `config/errors.php`. The exception responder renders the Inertia error page for web navigation errors, redirects back with a warning alert for expired sessions (419), and returns `ErrorToastResponseData` for Inertia mutations handled by the toast branch. Keep that payload aligned with the global listeners in `AppRoot.vue` when changing the contract.

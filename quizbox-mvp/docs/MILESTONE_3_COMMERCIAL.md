# Milestone 3 Commercial Layer

Free courses grant access directly. Premium enrollment and lesson access require
an active, in-date entitlement. Entitlements may reference a verified payment
record or an audited authorized grant.

The Paystack interface route returns provider/product metadata but performs no
live gateway call. Secret keys, callbacks, signatures, and production payment
verification remain configuration/integration gates.

Admin entitlement route: `POST /api/v1/admin/entitlements`.
Paystack interface: `POST /api/v1/commercial/paystack/interface`.


# QB-CX-08 — Payment Link, Entitlement & Access Architecture

## Principle
External gateway controls final checkout price/discount. QuizBox controls catalogue display and access entitlement. Clicking Buy is never proof of payment.

## PaymentLinks fields
payment_link_id, product_id, product_type, provider, payment_url, display_price_text, currency_label, active, access_mode, created_at, updated_at, updated_by.

## Access modes
FREE; EXTERNAL_LINK_MANUAL_ACTIVATION; EXTERNAL_LINK_VERIFIED_CALLBACK; ENTERPRISE_MANUAL; VOUCHER.

## Buy flow
Frontend requests active link by product_id → backend validates active product/link → returns provider+URL → frontend logs checkout-start → redirects.

## Providers
Paystack; Selar; Manual Invoice; extensible future providers.

## Security
- Allowlist trusted provider domains.
- No secret keys in frontend.
- Do not create entitlement from return URL alone.
- Verified mode must verify server-side using supported provider mechanism.
- Manual mode requires admin confirmation or voucher.
- Keep payment-link history.

## Entitlement fields
entitlement_id, user_id or enterprise_id, product_id, source, status, starts_at, expires_at optional, granted_by, payment_record_id optional, created_at.

## Agent task
Implement PaymentLinks.gs, Payments.gs, Entitlements.gs, admin management, checkout event logging and tests.

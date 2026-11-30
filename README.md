# Descriptor SARL website

## Backend API

Set `BACKEND_API_URL` to the backend API base URL, including `/api/v1`. It
defaults to `http://localhost:3001/api/v1`. Public pages load published
services, references and news from the backend; the backoffice uses a
same-origin Next.js proxy so the API URL remains server-side and HttpOnly auth
cookies can be forwarded. The proxy preserves backend `Set-Cookie` headers.

The backoffice is available at `/fr/backoffice` and `/en/backoffice`. It checks
the session with `GET /auth/me`, logs in/out through the backend, and relies on
backend authorization for every management request. The activity log is
available from the backoffice dashboard and records administrative changes,
contact-message access, and authentication events. Contact submissions go
directly through the proxy to `POST /contact`; this app no longer sends a
second notification email.

When a public resource endpoint is unavailable or has no published records, its
page shows a localized error or empty state; content is not fabricated as a
fallback. The existing locally bundled photos remain illustrative visual
assets, not resource records or depictions of client work.

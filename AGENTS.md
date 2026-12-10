# Brazil Project Operating Context

Last verified against production: 2026-12-10.

Read this file before working on the project. It is the primary orientation
document for future sessions. Do not repeat a full repository or server audit
unless the user explicitly requests one or a targeted verification contradicts
this document.

## User decisions (authoritative)

1. Production is the source of truth.
   - Use the code and data currently running in `/home/bassem/brazil` as the
     baseline for content, behavior, and records.
   - The local SQLite database is only a development copy and must not be used
     to infer current production data.
   - Before a change, verify only the targeted production code/data that can
     reasonably have changed; do not re-read the whole project.

2. There is no online payment gateway.
   - Sales, quotations, reservations, payment coordination, and customer
     follow-up are handled through WhatsApp only.
   - Do not treat Stripe, card collection, PaymentIntent, online checkout,
     invoices, coupons, or automated payment confirmation as required product
     flows.
   - Existing checkout/payment/invoice code is legacy or prototype code. Do not
     repair, extend, or present it as a live feature unless the user explicitly
     asks for that work.
   - Customer-facing conversion actions should lead to the existing WhatsApp
     contact flow. Do not invent or replace contact numbers without an explicit
     instruction; use the value currently approved on production.

3. Keep the two server projects separate.
   - Correct project: `/home/bassem/brazil`.
   - Different project: `/home/bassem/Girasol`.
   - Never copy assumptions, data, code, or uncommitted changes from `Girasol`
     into `brazil` unless the user explicitly requests it.

## Production access and identity

- SSH: `ssh bassem@50.6.250.81`
- Production project: `/home/bassem/brazil`
- Compose file: `docker-compose.production.yml`
- Public application endpoint currently verified: `http://50.6.250.81:8081`
- Production Git branch: `master`
- Production baseline before the 2026-12-10 site review:
  `c4c065cd89b72210db5d344ebb87d2dff9b80e06`.
- The site review implementation was deployed from commit:
  `9f36950af2c30510d44ad664b5bb16ccfc55d77f`.
- Docker access for this user requires `sudo`.
- Never store passwords, secrets, or `.env.production` values in this file,
  Git, chat summaries, or logs.

`www.girassolviagens.com` is not currently routed to this Brazil application.
Its `/api/cms/site-content/` endpoint returned 404 during the verification.
The Brazil deployment is exposed on port 8081.

## Runtime architecture

Request flow:

```text
Browser
  -> container Nginx on host port 8081
       -> /                    -> Next.js frontend:3000
       -> /api/ and /admin/    -> Django/Gunicorn web:8000
       -> /static/ and /media/ -> shared Docker volumes
       -> /ws/                 -> intended Daphne service:8001

Django
  -> PostgreSQL (production database)
  -> Redis (configured for Channels/Celery)
```

Technology stack:

- Frontend: Next.js 15, React 19, TypeScript, Tailwind CSS.
- Backend: Django 5, Django REST Framework, Simple JWT.
- Data/services: PostgreSQL 15, Redis 7.
- Runtime: Docker Compose, Gunicorn, Nginx.

The root Next.js layout loads the main public payload from Django
`/api/cms/site-content/`. Blog archive/detail pages use the separate paginated
CMS blog APIs. The frontend does not use the generated JSON file as its live
runtime source.

## Production state snapshot

Verified directly from PostgreSQL and the public API on 2026-12-10:

- 9 destinations.
- 17 active tours.
- 654 blog posts.
- 10 FAQs.
- 9 testimonials/reviews.
- 10 CMS pages.
- 5 offices.
- 3 team members.
- 1 Django user.
- 0 TourPackage rows.
- 0 bookings, payments, invoices, wishlists, hotels, rooms, or vehicles.
- Django `DEBUG=False`.
- Database vendor is PostgreSQL.
- Django system check passes and there are no pending migrations.

The stored `SiteProfile` counters are imported metadata and may be stale. At
the verification they still reported 19 tours, 744 posts, and 2 users, while
the actual tables contained 17 tours, 654 posts, and 1 user. Prefer actual
querysets/API arrays over these counters.

## Known runtime limitations

`backend/entrypoint.sh` always ends by launching Gunicorn and ignores the
service-specific command passed by Compose. Consequently, the containers named
`daphne`, `celery_worker`, and `celery_beat` were all running Gunicorn during
the production verification.

Observed effects:

- Normal Django HTTP APIs work.
- `/ws/notifications/` returns HTTP 502 because nothing listens on port 8001.
- Celery workers and Celery Beat are not actually running.
- Background invoice/notification tasks are therefore not operational.

These are not payment blockers because the approved business flow is WhatsApp
only. Fix them only when a requested feature genuinely needs WebSockets or
background jobs.

The frontend dashboard, contact form, newsletter form, wishlist, and checkout
contain prototype or local-only behavior. Do not infer a working backend flow
from their success messages or visual state.

Simple JWT token blacklisting is not installed. Browser logout removes local
tokens but does not revoke an issued refresh token server-side. Address this
only if authenticated customer accounts become part of the requested scope.

## Important code locations

- `backend/config/settings.py`: Django, database, REST, Redis, JWT settings.
- `backend/config/urls.py`: top-level API routes.
- `backend/apps/cms/site_content.py`: public site-content bundle.
- `backend/apps/cms/views.py`: CMS/blog APIs.
- `backend/apps/tours/`: tours, prices, departures, and serializers.
- `backend/apps/destinations/`: destination catalog.
- `backend/apps/bookings/`: legacy/prototype checkout and payment code.
- `backend/entrypoint.sh`: container startup behavior.
- `frontend/src/app/layout.tsx`: global layout and providers.
- `frontend/src/context/SiteContentContext.tsx`: client content provider.
- `frontend/src/lib/siteContent.ts`: server-side Django content fetch.
- `frontend/src/lib/blogApi.ts`: blog API access.
- `docker-compose.production.yml`: production services.
- `nginx/default.conf`: internal routing.

## Review implementation (2026-12-10)

The four approved review documents for the About, Contact, global site, and
tour pages define the following product rules:

- The About page contains the full Portuguese company copy, values, fourteen
  advantages, membership section, five package types, and a WhatsApp CTA.
- The Contact page sends the main quotation request to WhatsApp. Its smaller
  secure message form stores enquiries in Django only when Google reCAPTCHA
  keys are configured. Never show a fake success state when those keys are
  absent.
- The five operational bases are Fortaleza, Cairo, Luxor, Aswan, and Sharm El
  Sheikh. Preserve their multiple language-specific contact numbers.
- Footer contact numbers are +55 (85) 99904-7787 and +55 (85) 99994-8137.
  Telegram remains visibly marked as "Em breve" until a real username or URL
  is supplied; do not invent one.
- Tour itinerary headings must display the stored title exactly. Do not prefix
  a second day number.
- Land tours can have admin-managed 2027 departure dates, seasonal surcharge,
  and an outside-schedule fee. The published payment comparison is
  informational; every conversion action and the legacy checkout route hand
  off to WhatsApp.
- Google reCAPTCHA requires both `RECAPTCHA_SITE_KEY` and
  `RECAPTCHA_SECRET_KEY` in production. The keys were not present at review
  time, so the secure mini form remains disabled until they are provided.

## Safe working procedure

For analysis or implementation:

1. Read this file first.
2. Check local `git status` and the current revision.
3. If current production state matters, connect to
   `/home/bassem/brazil` and verify only the affected files, records, services,
   or endpoints.
4. Treat production PostgreSQL content as authoritative.
5. Preserve unrelated local and server changes.
6. Do not modify production, restart services, run migrations, or deploy unless
   the user has asked for that action.

Before a production data migration or deployment:

1. Confirm the target remains `/home/bassem/brazil`.
2. Confirm Git status and revision on both local and production.
3. Create a timestamped PostgreSQL backup before applying migrations.
4. Rebuild/restart only affected services.
5. Verify migration output, container processes, API data, assets, and rendered
   desktop/mobile pages.
6. Do not report success from container `Up` status alone; inspect the actual
   process when the service matters.

Useful read-only production checks:

```bash
cd /home/bassem/brazil
git status --short
git rev-parse HEAD
sudo docker compose -f docker-compose.production.yml ps
sudo docker compose -f docker-compose.production.yml top
sudo docker compose -f docker-compose.production.yml exec -T web python manage.py check
sudo docker compose -f docker-compose.production.yml exec -T web python manage.py migrate --check
```

## Local verification baseline

For the 2026-12-10 review implementation, the following checks passed locally:

```powershell
cd backend
python manage.py check
python manage.py makemigrations --check --dry-run
python manage.py test apps.cms.tests apps.tours.tests apps.destinations.tests -v 2

cd ..\frontend
npm run build
```

The explicit Django test modules discovered and passed 24 tests. The tests are
focused on CMS/blog content, tours, destinations, and reviewed data. They do
not prove that authentication, bookings, payments, WebSockets, or Celery flows
work.

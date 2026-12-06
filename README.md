# Debt Collection & Staged Recovery ERP

A full-stack ERP for tracking debts and staged collection: customers and collection agents, debts with automatic references, payment plans with monthly installments, immutable payment records, overdue alerts, and a customer-level debt aging report (0-30 / 31-60 / 61-90 / 90+ buckets) with CSV export. Arabic (RTL) and English UI.

The original concept document targeted ASP.NET Core + SQL Server + React; the implementation uses the Django + Django REST Framework + Nuxt 3 + PostgreSQL pattern so it can run entirely on free-tier hosting with the same feature scope.

## Stack

- **Backend:** Django 5 + Django REST Framework + SimpleJWT, PostgreSQL (Neon in production), Redis cache with a local-memory fallback, Gunicorn
- **Frontend:** Nuxt 3 (SPA) + Pinia + vue-i18n, Arabic/English with RTL support
- **Ops:** Dockerfiles for both apps, `docker-compose.yml` for the full stack, GitHub Actions CI (backend tests, frontend build, Docker smoke test)

## Features

- Agents and customers with per-customer open-debt totals
- Debts with auto references (`DBT-00001...`), status cascade (open → partially paid → settled, or written off)
- Payment plans: monthly installment split with the remainder on the last installment; plan states (active / completed / broken)
- Immutable payment records (no edit/delete of money records); payments can be linked to installments
- Automatic overdue alerts (idempotent generation, due-soon / overdue / broken-plan kinds, dismiss flow)
- Dashboard: outstanding totals, overdue amounts, due this week, collected this month, plan health, open alerts
- Debt aging report per customer with bucket totals and CSV export
- JWT auth with refresh; seeded admin and sample data for first run

## Run with Docker

```bash
docker compose up --build
```

- API: http://localhost:8000/api/v1/health/
- Web: http://localhost:3000
- The backend image runs migrations, seed data, and creates the admin user from env on start.

## Local development

```bash
cd backend && pip install -r requirements.txt
SECRET_KEY=dev DEBUG=True REDIS_URL=locmem://local python manage.py migrate
SECRET_KEY=dev DEBUG=True REDIS_URL=locmem://local python manage.py seed_data
SECRET_KEY=dev DEBUG=True REDIS_URL=locmem://local python manage.py ensure_admin
SECRET_KEY=dev DEBUG=True REDIS_URL=locmem://local python manage.py runserver

cd frontend && npm ci && npm run dev
```

## Tests

```bash
cd backend && SECRET_KEY=test DEBUG=True REDIS_URL=locmem://local python manage.py test
```

26 tests cover plan generation, payment cascades, overdue alerts, aging buckets, and API access rules.

## Environment

| Variable | Purpose |
| --- | --- |
| `SECRET_KEY` | Django secret |
| `DATABASE_URL` | PostgreSQL connection string |
| `REDIS_URL` | Redis URL, or `locmem://...` for local memory |
| `ALLOWED_HOSTS` | Comma-separated hosts |
| `CORS_ALLOWED_ORIGINS` | Exact frontend origins |
| `FRONTEND_URL` | Frontend base URL |
| `DJANGO_SUPERUSER_USERNAME` / `DJANGO_SUPERUSER_PASSWORD` / `DJANGO_SUPERUSER_EMAIL` | Seeded admin |
| `NUXT_PUBLIC_API_BASE_URL` | Frontend → API base URL (build arg) |

Original concept notes stay in [TECHSTACK.md](./TECHSTACK.md).

## Live deployment

| Component | Platform | URL |
| --- | --- | --- |
| Backend API (Django + DRF, Docker) | Render | https://debt-collection-api.onrender.com/api/v1/ |
| API health check | Render | https://debt-collection-api.onrender.com/api/v1/health/ |

Frontend hosting details are added here once the frontend deployment is verified live.

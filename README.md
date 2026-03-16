# LMS Monorepo (Vercel-ready frontend + Express backend)

This repo now supports **direct Vercel deployment from repository root** for the Next.js frontend.

## Structure

- `app/`, `components/`, `lib/`, `store/`, `styles/`: Next.js frontend (root app used by Vercel)
- `backend/`: Express TypeScript backend (deploy separately, e.g. Render)
- `docs/schema.sql`: MySQL schema matching LMS entities and constraints
- `frontend/`: original scaffold copy retained for reference

## Deploy frontend to Vercel

1. Import this repo in Vercel.
2. Keep root directory as `/`.
3. Add env vars:
   - `BACKEND_URL=https://<your-backend-domain>` (used by Next rewrites to proxy `/api/*`)
   - Optional: `NEXT_PUBLIC_API_BASE_URL=/api` (default already)
4. Deploy.

With this setup, browser requests to `/api/*` are proxied by Next.js to `${BACKEND_URL}/api/*`.

## Backend notes

The current backend implementation is scaffold-level and uses in-memory repositories.
For production, replace repository layers with MySQL (Prisma/Knex) and run `docs/schema.sql` migrations.

# LMS Monorepo Scaffold

This repository includes a backend (`backend/`) and frontend (`frontend/`) scaffold based on your provided LMS architecture.

## Included

- Database schema SQL in `docs/schema.sql`
- Express TypeScript backend with routes:
  - `/api/health`
  - `/api/auth/*`
  - `/api/subjects/*`
  - `/api/videos/:videoId`
  - `/api/progress/*`
- Next.js frontend app-router skeleton with subject/video/auth/profile routes and reusable component folders.

## Notes

- Current data layer is in-memory to keep the scaffold runnable quickly.
- Replace repositories with MySQL/Prisma/Knex implementations for production.

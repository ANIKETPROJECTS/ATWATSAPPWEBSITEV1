# AtWassup

AtWassup is a marketing website for an AI-powered WhatsApp Business automation platform.

## Run & Operate

- Use Replit's Run button to start the managed `artifacts/wassup: web` and `artifacts/api-server: API Server` services. The web service serves the site; the API handles demo and contact requests at `/api`.
- `pnpm install --frozen-lockfile` — install dependencies from the pnpm lockfile
- `pnpm run typecheck` — typecheck all workspace packages
- `pnpm --filter @workspace/wassup run typecheck` — typecheck the website
- `pnpm --filter @workspace/api-server run typecheck` — typecheck the API
- SMTP secrets required for email delivery: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `LEAD_INBOX`
- PostgreSQL is not required by the current website or API runtime

## Stack

- pnpm workspaces, Node.js 20+, and TypeScript
- Website: React, Vite, and Tailwind CSS
- API: Express 5, with Zod request validation and SMTP email delivery

## Where things live

- `artifacts/wassup` — public marketing website
- `artifacts/api-server` — health and lead-submission API
- `lib/api-spec` — API contract; generated client and validation packages are in `lib/api-client-react` and `lib/api-zod`

## Pointers

- `.env.example` contains placeholders only. Keep real SMTP credentials in Replit Secrets, not in tracked files.

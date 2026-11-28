# Reciptor

A Next.js and TypeScript application for managing receipts and warranties, with separate user and retailer interfaces.

## Implemented source

- Supabase authentication, session handling, and user/retailer routes.
- Typed Supabase data services for receipts, products, profiles, and warranties, with create/read/update/delete operations.
- User and retailer dashboards, receipt filtering, and CSV exports.
- A session-protected `/api/ai/chat` endpoint using OpenAI for warranty analysis, claim-message generation, and contextual chat.
- React Query data hooks, Tailwind CSS interfaces, and Framer Motion animations.

Receipt OCR/scanning is not implemented; the receipt screen identifies it as upcoming. Some subscription and support screens contain interface placeholders. This source snapshot does not claim completed payment, claim-submission, or document-ingestion integrations.

## Stack

Next.js 15, React 18, TypeScript, Tailwind CSS, Supabase Auth/Postgres, TanStack React Query, OpenAI SDK, Recharts, and Framer Motion.

## Local setup

Use a Node.js version compatible with Next.js 15, npm, and your own Supabase project.

```sh
npm ci
cp .env.example .env.local
```

Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`. Add your server-side `OPENAI_API_KEY` to enable the warranty/claim assistant.

Review `supabase/migrations/` before applying the SQL to your own project. The files include the application's transition from Clerk identifiers to Supabase Auth; they do not contain a populated hosted database. Configure Supabase Auth callback URLs for your local or deployed domain.

```sh
npm run dev
```

Open `http://localhost:3000`. Production commands are `npm run build` and `npm start`.

## Portfolio publication

This repository contains a sanitized current-source snapshot without private git history or local environment files. Original development notes, editor settings, lint outputs, and a local key-update helper were omitted because they contain environment-specific information and are not required to run the app. Application source, public assets, SQL migrations, and dependency definitions are unchanged.

The earlier Vercel demo addresses were unavailable when checked on 28 November 2026. This repository is the current source reference.

No license file was present in the original project. This publication does not add a software license or change dependency licenses.

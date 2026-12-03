# Reciptor

Reciptor is a receipt and warranty workspace for customers and retailers. It groups the purchase record, warranty dates, and supporting details so they can be found when a return or claim comes up.

![Reciptor marketing page with the interactive receipt illustration](docs/showcase.jpg)

[Product walkthrough](https://reciptor-web.vercel.app/marketing)

## Why build it

A paper receipt, a purchase email, and the warranty terms often end up in three different places. The product brings them into one record that a customer can revisit and a retailer can organize. The two account roles have distinct routes, while both use the same underlying receipt and warranty model.

## Architecture

```mermaid
flowchart LR
    UI["Next.js customer and retailer screens"] --> Auth["Supabase Auth"]
    UI --> Services["Typed receipt and warranty services"]
    Services --> DB["Supabase Postgres and row policies"]
    UI --> Assistant["Session-protected optional assistant"]
    Assistant --> OpenAI["OpenAI API"]
```

The App Router separates public, customer, and retailer routes. The Supabase middleware resolves sessions and account roles. React Query caches data requests from `src/lib/api/`. The retailer and customer screens share typed services for receipts, warranties and products. CSV export runs from the application interface.

## Local development

Use Node.js 24, npm, and a dedicated Supabase development project.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Set the public project URL and anonymous key in `.env.local` before starting Next.js. Review and apply the SQL migrations in lexical order against the intended schema, including the transition to Supabase Auth. Configure the auth callback URLs for `http://localhost:3000` and your deployment as needed. The optional assistant uses the server-only `OPENAI_API_KEY`.

The local workspace is served at `http://localhost:3000`. Use separate customer and retailer accounts when checking account routing or trying data changes.

## Verification and deployment

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

CI uses public placeholder values to compile the account routes. Verify account sign-in, receipt creation, role isolation and CSV export against a real development database before deploying a new account release. Next.js production hosting needs the same Supabase variables and matching auth callbacks. The live product page above serves the existing production revision.

## Scope

This repository is a sanitized source snapshot. It includes the original interface, public assets, data services and migrations. Receipts are entered through the existing flows. OCR, payments, and automated claim submission are outside the current implementation.

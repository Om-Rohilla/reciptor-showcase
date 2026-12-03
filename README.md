# Reciptor

Reciptor keeps purchase receipts and warranty dates together. The public sample workspace lets you create, edit, filter, and remove receipts, check warranty dates, and export a CSV.

[Existing live Reciptor project](https://reciptor-web.vercel.app/marketing) · [Public source repository](https://github.com/Om-Rohilla/reciptor-showcase)

The demo starts with fictional purchases and stores edits in this browser. There is no account or database dependency for the demo. Review or clear the browser's site data to remove your demo entries.

## Run the sample workspace

Use Node.js 24 and npm.

```sh
npm ci
npm test
npm run lint
npm run typecheck
npm run build
npm start
```

Open [localhost:3000/demo](http://127.0.0.1:3000/demo). Use `npm run dev` for development. The tests cover date validation, warranty status, and CSV quoting and formula neutralization.

## Account deployment

The source includes Next.js customer and retailer routes and Supabase Auth and Postgres data services. A checkout starts in sample mode. For an account deployment, configure a working Supabase project, review and apply the migrations under `supabase/migrations/`, and configure the Auth callback URL and email confirmation. Verify the customer and retailer authorization paths against that database before enabling account access. The existing production URL runs a different revision with its own hosting configuration.

Copy `.env.example` into a local ignored `.env.local` for account testing. Populate the project URL and anonymous client key, then set `RECIPTOR_ENABLE_ACCOUNTS=true`. Keep any optional `OPENAI_API_KEY` on the server. The claim assistant responds only when accounts are enabled and the separate provider key is configured.

Publish with Next.js on Vercel using `npm ci` and `npm run build`. The default sample mode needs no deployment variables. Existing private Git history, environment files and hosted data are outside this source snapshot. No license file was present in the original project.

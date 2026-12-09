# ZeeNovo home page

Next.js App Router implementation of the ZeeNovo home page in the [Figma design](https://www.figma.com/design/rrHHtxngRbQaUSuoeGZPRx/zeenovo-new-website?node-id=69-5453).

## Run locally

Content lives in Payload CMS (Postgres). Copy `.env.example` to `.env` and set `DATABASE_URL` and `PAYLOAD_SECRET`.

```bash
npm install
npm run seed   # fills an empty database with the site's content
npm run dev -- --port 3000
```

Open [http://localhost:3000](http://localhost:3000) for the site and [http://localhost:3000/admin](http://localhost:3000/admin) for the CMS. The first account you create is an admin.

After changing a collection, global or block in `src/payload`, run `npm run generate:types` and `npx payload migrate:create <name>`. Production applies migrations on start; it never pushes schema changes.

`next build` does not connect to the database, but `DATABASE_URL` and `PAYLOAD_SECRET` must be set (any value works for a build).

## Security and review settings

- `npm run dev` serves on this machine only. Use `npm run dev:lan` when you need to open the site from a phone on the same network.
- Security headers (content security policy, clickjacking and content-type protection, referrer and permissions policy) are set in `next.config.ts`.
- Review hosts (`*.vercel.app`, `*.amplifyapp.com`) send `X-Robots-Tag: noindex, nofollow`, so search engines skip them. The production domain is not affected.
- The YBM feedback widget (project `zeenovo-v2`) loads on review hosts only: every branch's `*.vercel.app` link and `*.amplifyapp.com` builds. It never loads on the production domain. To use it elsewhere, for example for local review, set `NEXT_PUBLIC_FEEDBACK_PROJECT` (its value is the project name); leave that unset on the production site.

# Minik Bir İsim

A Turkish-language baby name poll built with React, Vinext, Cloudflare Workers and D1.

![Minik Bir İsim](public/minik-bir-isim.png)

Each participant compares nine names in 36 randomized pairs. A browser cookie lets them resume. D1 records each pair once per participant. Results rank names by the percentage of comparisons won.

## Run locally

Use Node.js 22.13 or newer and npm. From the repository root, run the following commands.

```sh
npm ci
npm run build
npx wrangler d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_votes.sql
npx wrangler d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0001_family.sql
npm start
```

Apply each migration once to a fresh database. The active poll uses the family tables. The repository contains schema definitions only.

## Customize

- Edit `lib/names.ts` before collecting votes. Votes reference names by position.
- Replace the domain and sharing metadata in `app/layout.tsx` and personalize the Turkish copy in `app/page.tsx`.
- The results route is unlisted but public. Anyone with its URL can see nicknames and favorites. Add access controls if needed.
- Analytics is disabled in this copy. Review the consent flow before configuring your own GA4 measurement ID in `lib/analytics.ts`.
- For Sites hosting, set your own project ID in `.openai/hosting.json` and bind a D1 database as `DB`.

Font licenses for Nunito and Fraunces are included in `public/`.

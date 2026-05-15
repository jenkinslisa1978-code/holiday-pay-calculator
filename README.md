# UK Holiday Pay Calculator

Site #2 in the UK calculator portfolio. Static Next.js site implementing UK holiday pay law as amended by the Working Time Regulations 2024 reforms.

## Stack

Same as [Working Days Calculator UK](https://workingdayscalculator.co.uk):

- Next.js 16 (App Router, static export)
- React 19
- Tailwind CSS 4
- TypeScript (strict)
- Vitest (25 tests covering entitlement and pay calculations)

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # vitest
npm run build      # static export -> ./out
```

The prebuild hook runs the bank-holiday staleness check (90-day window) and the full test suite. Refresh bank holiday data with `npm run refresh:bank-holidays`.

## Mandatory test coverage

All seven scenarios from the briefing section 13 pass:

| # | Scenario | Expected |
|---|---|---|
| 1 | Standard FT, 5 days/week | 28 days/year |
| 2 | 3 days/week PT | 16.8 days/year |
| 3 | Zero-hours, 200 hrs worked | 24.14 hrs accrued |
| 4 | Mid-year joiner (1 Oct), FT statutory | ~14 days |
| 5 | Mid-year leaver (30 Sep), 5 taken, FT statutory | ~14 accrued, 9 owed |
| 6 | Rolled-up: 100 hrs * £12/hr | £144.84 |
| 7 | Term-time post-2024: 39 weeks * 25 hrs | 117.68 hrs |

## Pages

20 pages — entitlement calculator (homepage) + 14 specialist calculator/explainer pages + WTR 2024 pillar page + about/privacy/contact + sitemap/robots.

## Deploying to Render

`render.yaml` blueprint is included.

1. Push to GitHub.
2. Render -> New -> Blueprint -> connect repo.
3. Set `NEXT_PUBLIC_SITE_URL` to the live URL.
4. Set `NEXT_PUBLIC_GA_ID` to the GA4 measurement ID (create a new GA4 property for this site).
5. Add custom domain in Render -> point DNS to Render's records.

## Launch checklist

- [ ] Buy domain (`.co.uk` for UK signal).
- [ ] Deploy to Render with env vars set.
- [ ] Create GA4 property and put the measurement ID in `NEXT_PUBLIC_GA_ID`.
- [ ] Verify in Google Search Console; submit `/sitemap.xml`.
- [ ] AdSense — should be approvable immediately (same publisher account as site #1).
- [ ] Add reciprocal cross-link from site #1 footer.

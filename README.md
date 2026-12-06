# foxapis-funding-alerts-nextjs

A small Next.js page that lists new private raises (SEC Form D filings) from the last 7 days, using the [FoxAPIs](https://foxapis.com?ref=starter-nextjs-funding) API. Each row links the SEC filing it comes from.

## What it looks like

Real output from a run on 2 December 2026 (first four of ten rows):

| Company | Where | Industry | Offering | Sold so far | Filed |
|---|---|---|---|---|---|
| Preferred Capital Partners Fund LLC | SHERIDAN, WY | Other | $2,000,000 | nothing sold yet | 2026-12-01 |
| Lawrence Series of Loan LLC | LAS VEGAS, NV | Residential | $220,000 | $220,000 | 2026-12-01 |
| New Legacy Goldcrest, LLC | NEW YORK, NY | Pooled Investment Fund | not stated | $2,573,000 | 2026-12-01 |
| High Country Crane & Rigging Fund, L.P. | Cisco, TX | Other | not stated | nothing sold yet | 2026-12-01 |

A Form D is a notice a company files after a private sale of securities. It is not a funding announcement: read the linked filing before you rely on a figure.

## Run it

```bash
git clone https://github.com/OsakaSaul/foxapis-funding-alerts-nextjs
cd foxapis-funding-alerts-nextjs
npm install
cp .env.example .env.local     # then put your key in FOXAPIS_KEY
npm run dev
```

A key starts with `fxp_`. Create one, no card, at <https://foxapis.com/trial?ref=starter-nextjs-funding>. The key is read on the server only (`lib/foxapis.js`) and never reaches the browser. Never commit `.env.local`.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FOsakaSaul%2Ffoxapis-funding-alerts-nextjs&env=FOXAPIS_KEY&envDescription=Your%20FoxAPIs%20key%20(starts%20with%20fxp_)&envLink=https%3A%2F%2Ffoxapis.com%2Ftrial)

Vercel asks for `FOXAPIS_KEY` when you deploy.

## How it works

- `lib/foxapis.js` calls `GET https://api.foxapis.com/v1/raises/form-d/list` with the key as a bearer token.
- `app/page.js` renders the rows. The page is rebuilt at most once an hour (`revalidate = 3600`), so a busy page does not spend credits on every visit.
- Calls are charged in credits (what a call costs: <https://foxapis.com/pricing?ref=starter-nextjs-funding>); a call that returns nothing is not charged.

Change the window or the number of rows in `app/page.js`. The other filters (state, industry, amount) are in the [API reference](https://foxapis.com/api/?ref=starter-nextjs-funding).

## License

MIT. Data from [FoxAPIs](https://foxapis.com?ref=starter-nextjs-funding); this project is not affiliated with the SEC.

---

Part of the Fox family, made by one developer: [FoxAPIs](https://foxapis.com), [FoxPlug](https://foxplug.com), [GetFoxChat](https://getfoxchat.com) and [MentionFox](https://mentionfox.com). Every product is listed at https://github.com/OsakaSaul/OsakaSaul .

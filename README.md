# Central Lakes Cleaning

[Client preview](https://nurul836.github.io/central-lakes-cleaning/)

React, Vite, TypeScript and Tailwind. Node 24. Run `npm ci`, then `npm run dev` for local development. `npm run build` type-checks the project and renders static HTML into dist. Run `npm test` with Edge installed to check all routes and create full-page screenshots.

GitHub Pages serves the committed docs directory on main. Refresh docs from dist after a successful build and test. The public preview includes noindex on every page. Update the site URL in render.mjs and review indexing settings before any authorised production migration.

## Source audit

Reviewed the [original site](https://www.clcleaning.co.nz/) at desktop and mobile widths, its seven services, contact, about, gift vouchers, blog and four articles, jobs and cleaner listing. Browser styles showed #9F17BD, #F5F0F7, #1D0E03 and #564A42. A floating review widget obscured mobile copy and desktop booking controls crowded the wordmark. The new layout separates these elements, surfaces all services in navigation and routes quote requests by service.

Review excerpts and the 5.0 rating across 25 reviews come from the original site's embedded Google widget. This is a snapshot. Confirm the current count and Google profile URL before launch. Last-minute availability requires an external security check. No individual openings are advertised. The Google application may require sign-in.

## Production handoff

The quote form is local only. Approve a destination, retention policy, privacy wording and consent process before enabling delivery. Jotform and job applications open the existing live services. Payments are disabled. The verified Stripe checkout references are recorded in production-links.json and excluded from the deployed build. Reconfirm current prices and terms with the owner before activation.

All photographs are generated illustrations of local settings and spaces. The wordmark and mountain graphic are proposed designs. Obtain owner sign-off on branding, imagery, edited articles, service scope, reviews, listing status and booking policies. No production domain, DNS or existing website changes are part of this preview.

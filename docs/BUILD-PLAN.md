# Phase 2 build plan (working notes)

Status: content for the new pages is written into `content/site.json`; the pages
themselves are not built yet. The live site is still the approved Phase 1 page.

## Pages to create
| File | Purpose | Renders from |
| --- | --- | --- |
| `services.html` | four service units, each with who it is for and deliverables | `servicesPage` |
| `portfolio.html` | filterable grid, cards link to a case page when `status` is `case` or `product` | `portfolioPage`, `projects` |
| `about.html` | bio, qualifications, experience, courses, languages, membership, approach | `aboutPage` |
| `request.html` | the real form, posting to the Google Form endpoint | `requestPage`, `form` |
| `work/skip.html` | SKIP case study, content slots | `projects` entry `slug: skip` |
| `work/e-guide.html` | digital product sample, content slots | `projects` entry `slug: e-guide` |
| `404.html` | not found, links home | static |
| `index.html` | homepage rewritten: value, services teaser, featured work, process, about, tools, why, contact | existing keys plus `servicesPage.units`, `projects`, `servicesPage.process` |

## Renderer work in `assets/js/app.js`
1. `window.NDS_BASE` prefix for pages in `work/` so `fetch` and JSON asset paths resolve.
2. Page switch on `document.body.dataset.page`: home, services, portfolio, about, request, work.
3. Work pages read `data-project="skip|e-guide"` and render sections; a section whose
   text is empty renders the slot block (`.slot`) with `ui.slotPending` and `ui.slotNote`.
4. Request page: build the service select from `servicesPage.units` plus `requestPage.other`;
   validate name, email, message; POST urlencoded to `form.endpoint` with `mode: 'no-cors'`;
   on send show the success panel; always show the mailto fallback under it.
5. Keep the language switch, mobile menu, filters and focus handling already in place.

## New CSS components
Page hero (`.phero`), deliverables list (`.deliv`), process steps (`.steps`),
case study layout (`.case`), slot block (`.slot`), form (`.form`, `.field`),
success/error panel (`.notice`), breadcrumb (`.crumbs`).

## Assets still to make
- `assets/img/skip-cover.svg`, `assets/img/eguide-cover.svg` (abstract, in palette).
- PNG favicons 32 and 180 for older Safari (`assets/brand/favicon-32.png`, `apple-touch-icon.png`).
- `sitemap.xml`, `robots.txt`.

## Content slots waiting on Nourhan
- SKIP: problem, audience, approach, module list, tools, results. Source material is in
  her Classroom (surveyed 17 Dec); the design evidence is in the report to main.
- e-guide: same six slots.
- LinkedIn URL, portrait photo.

## Form receiver
See `form/README.md`. Endpoint and field ids already live in `content/site.json` under `form`.

## Verification before reporting done
Local server on :8811, headless Chrome for AR and EN at 1440 and 390 widths, plus a real
submission from the request page with the row checked in the sheet.

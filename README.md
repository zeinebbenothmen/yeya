# AIESEC Hadrumet Opportunities

Responsive opportunity finder for AIESEC Hadrumet in Sousse, Tunisia. Built with React, Vite, and Tailwind CSS.

## Features

- Browse Global Volunteer, Global Teaching, and Global Talent listings.
- Filter by experience type, role/organisation, and whether compensation is listed.
- Responsive layout for mobile and desktop.
- Uses a static snapshot of the supplied opportunity sheet; no applicant data is collected.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; Vite writes the static site to `dist/`.

## Data and publishing notes

The listings are a static snapshot and may be out of date. Confirm availability, application deadlines, compensation terms, eligibility, and public-facing LC copy before deployment. Dates shown are source-sheet creation dates, not deadlines. The application links to the official AIESEC opportunity search for current details.

The page does not collect or display applicant names, contact details, CVs, or notes. Refresh `src/opportunities.js` only from an approved source.

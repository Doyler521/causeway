# Causeway

An Employer Supported Volunteering (ESV) platform that connects corporate
employees to local volunteer opportunities, and gives employers the data to
prove their CSR days are being used.

Rebuilt and properly engineered in 2026 from a 2024 university dissertation
prototype. Three connected views:

- **Employee** — discover and filter opportunities, see a personalised match
  score, register and cancel, track volunteer hours and badges, and tune
  matching from a preferences screen.
- **Charity** — post and edit opportunities, see who has signed up, and track
  fill rates.
- **HR** — company-wide CSR utilisation, uptake by department, cause mix, and
  an impact report for ESG reporting.

## Tech

React + Vite, styled with Tailwind, icons from lucide-react. All data is
currently demo data held in app state.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Roadmap

- Supabase authentication and database (replacing demo data)
- Real charity onboarding
- Map view of nearby opportunities

# Elenii OS

Elenii OS is an AI-powered institutional operating system for Project Elenii LTD, a Nigerian social enterprise building Elenii Shepherd: an accessibility ecosystem for people with visual impairments.

The MVP helps Project Elenii manage its dossier, grant opportunities, proposal drafting, partner and mentor records, evidence, research ideas, impact metrics, and settings in one responsive web app.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Current MVP features

- Responsive dashboard with grants, deadlines, reach, partners, funding status, pending tasks, and activity.
- Knowledge base for official facts and language guardrails.
- Editable official dossier sections with copy buttons.
- Grants and opportunities tracker with seeded opportunities and manual add form.
- Grant Link Analyzer placeholder that stores a URL and returns structured mock AI analysis.
- Application Builder that generates first-pass answers from stored dossier text.
- Partnerships / CRM with partners separated from mentors, advisors, and references.
- Impact metrics page with verified-metrics warning.
- Evidence Vault with manual document records and staged upload UI.
- Research Workspace for abstracts, statuses, and possible publication venues.
- Settings for organization profile, official numbers, AI provider placeholder, and GitHub repo.

## Data

Seed data lives in `/data`:

- `dossier.json`
- `grants.json`
- `contacts.json`
- `metrics.json`
- `evidence.json`
- `research.json`

Browser edits are persisted in `localStorage` for the MVP. No database is required.

## Roadmap

1. Real AI integration.
2. Web grant scraper.
3. Document upload and vector search.
4. Proposal generator with funder-specific style and word-count controls.
5. Gmail and calendar integration.
6. Multi-organization SaaS.

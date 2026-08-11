# SpaceTraveler Interactive Calculator 2026

A small browser-only calculator made with HTML, CSS and JavaScript.

## No database
There is no backend, database, login, API or paid service. All calculations happen in the visitor's browser.

## Exact GitHub + Cloudflare setup

### 1. GitHub
Create a NEW repository named:

`spacetraveler-interactive-calculator-2026`

Private is fine.

Upload the contents of this folder so the repository root contains:

`public/`
`wrangler.jsonc`
`README.md`

Do not put another `spacetraveler-interactive-calculator/` folder around them.

### 2. Cloudflare
Open Workers & Pages → Create application → Get started beside Import a repository.

Connect GitHub and choose:

`spacetraveler-interactive-calculator-2026`

Use these exact settings:

Project name:
`spacetraveler-interactive-calculator-2026`

Build command:
leave EMPTY

Deploy command:
`npx wrangler deploy`

Non-production branch builds:
OFF is simplest.

Then choose Save and Deploy / Deploy.

### 3. Critical rule
The Cloudflare Worker/project name must exactly match the `name` in `wrangler.jsonc`:

`spacetraveler-interactive-calculator-2026`

If you choose another Cloudflare project name, change the `name` in `wrangler.jsonc` to exactly the same name and push the change to GitHub before deploying.

### 4. After deployment
Cloudflare will provide a `workers.dev` URL. Open it and the calculator should load.

### 5. Updating it
After the GitHub repository is connected, future commits to the production branch can trigger automatic deployments.

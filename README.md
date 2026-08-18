# MooreSpend AI

MooreSpend AI is an AI-native expense intelligence platform designed for grant-funded and compliance-sensitive organizations. The MVP demonstrates agentic receipt ingestion, grant-to-expense compliance validation, and executive dashboards with AI-generated insights.

## Architecture overview

- Frontend: Next.js 16 App Router with TypeScript
- UI: Tailwind + Shadcn-inspired component primitives
- AI workflow: agent orchestration modules in /agents
- Data layer: Supabase Postgres + RLS-ready schema
- Validation: Zod models for every input and output contract
- Infra: Vercel-ready deployment and environment configuration

## Agent workflow

```mermaid
flowchart LR
    A[Receipt Upload] --> B[Vision Extraction Agent]
    B --> C[Structuring Agent]
    C --> D[Supabase Storage]
    D --> E[Compliance Agent]
    E --> F[Insight Agent]
    F --> G[Dashboard + Audit Summary]
```

## Core workflow

1. A receipt or invoice is uploaded through the drag-and-drop Uploader.
2. The Vision Extraction Agent parses invoice metadata and returns structured values.
3. The Structuring Agent normalizes categories and identifies anomalies.
4. The Compliance Agent matches spend against restricted grant categories.
5. The Insight Agent creates a grant-level burn-rate and compliance summary.
6. The dashboard surfaces spending, flags, and supported explanations in one place.

## Project structure

- /app
- /app/api
- /agents
- /components
- /db
- /lib
- /utils

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy the example environment file:

```bash
cp .env.example .env.local
```

3. Populate values for Supabase and AI providers:

```env
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
OPENAI_API_KEY="your-openai-key"
```

4. Start the app:

```bash
npm run dev
```

5. Open the app at http://localhost:3000

## Supabase setup

Use the SQL in /db/schema.sql and /db/seed.sql to create the required tables, policies, and demo data.

## Deployment to Vercel

1. Push the repo to GitHub.
2. Import the project into Vercel.
3. Add the environment variables from .env.example.
4. Deploy.
5. Confirm the build passes and the dashboard loads with seeded data.

## Compliance and privacy

- Donor names and personal identifiers are never sent to the LLM.
- Only non-sensitive financial metadata is passed for policy reasoning.
- All grant decisions are stored with a reason trace and timestamp.

## Demo data

The seeded demo includes:

- 3 grants with varied restriction models
- 10 expenses across operating and program categories
- Precomputed compliance flags and reasons
- AI-generated insight summaries for each grant

## Scripts

```bash
npm run dev
npm run build
npm run lint
```

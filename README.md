# GenbaGuard

GenbaGuard is a simple predictive maintenance web app for industrial machines. It helps teams review machine health, spot risks early, and get AI-powered repair advice from a clean dashboard.

## What this project does

GenbaGuard lets users:

- Enter machine data such as temperature, vibration, pressure, age, and operating hours.
- Send that data to an AI assistant for a structured maintenance diagnosis.
- View machine risk levels, likely causes, recommended actions, and urgency windows.
- Track all past analyses in a history view.
- Monitor machine health from a dashboard and keep machine profiles in a database.

## Main features

- AI maintenance assistant
- Risk-based diagnosis with clear action suggestions
- Fleet dashboard with summary counts
- Analysis history with filtering
- Machine registry with latest status
- MySQL database storage through Prisma

## Tech stack

- Next.js
- React and TypeScript
- Prisma ORM
- MySQL
- Groq AI for analysis

## Getting started

1. Start the MySQL database:

```bash
docker compose up -d
```

2. Install dependencies:

```bash
pnpm install
```

3. Create a .env file with:

```env
DATABASE_URL="mysql://root:genba_guard_pass@localhost:3306/genba_guard"
GROQ_API_KEY="your-groq-api-key"
```

4. Generate Prisma client and push the schema:

```bash
pnpm prisma generate
pnpm prisma db push
```

5. Start the app:

```bash
pnpm dev
```

Open http://localhost:3000 to view the app.

## Project pages

- /assistant: diagnose a machine
- /dashboard: overview of machine health
- /history: past analyses and alerts
- /machines: machine profiles

## Notes

The app stores machine records, analysis results, and alerts in the database so the system can build a history of maintenance activity over time.

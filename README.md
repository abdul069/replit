# Creadmin Hub

Centrale werklaag voor het Belgische accountantskantoor **CreaTax**, boven de
boekhoudpakketten van klanten. Het kantoor werkt in Creadmin Hub voor
afsluiting, compliance, AI-analyse en klantcommunicatie; de klant boekt in zijn
eigen pakket.

## Stack

- Next.js 15 (App Router, TypeScript, Server Components)
- Tailwind CSS v4 + shadcn/ui (New York style)
- Supabase (PostgreSQL, Auth, Storage)
- tRPC v11 + TanStack Query
- react-hook-form + zod
- Inngest (background jobs)
- Anthropic Claude SDK
- date-fns met `nl-BE` locale

## Setup

```bash
pnpm install
cp .env.local.example .env.local
# Vul de Supabase, Anthropic, Inngest en encryptie-sleutels in
pnpm dev
```

## Scripts

| Script              | Beschrijving                       |
| ------------------- | ---------------------------------- |
| `pnpm dev`          | Start de Next.js dev server        |
| `pnpm build`        | Productie build                    |
| `pnpm start`        | Productie server                   |
| `pnpm lint`         | ESLint                             |
| `pnpm typecheck`    | TypeScript controle (`tsc --noEmit`) |

## Project structuur

```
app/                          # Next.js App Router
  (auth)/                     # publieke auth-routes (/login, /signup)
  (kantoor)/                  # interne kantoor-app
  (klant)/klant/              # klantportaal onder /klant/*
  api/trpc/[trpc]/            # tRPC fetch handler
  api/inngest/                # Inngest webhook
components/
  ui/                         # shadcn componenten
  kantoor/ klant/ shared/
lib/
  supabase/                   # browser, server en middleware client
  trpc/                       # context, root router, browser provider
  integraties/                # Yuki en toekomstige pakket-adapters
  ai/                         # Claude client + anomalie / inzichten
  compliance/                 # Belgische deadline-berekeningen
  utils/                      # format helpers (euro, datum), env validatie
inngest/
  client.ts
  functions/                  # background jobs
supabase/
  migrations/                 # SQL migraties
```

## Talen & locale

De volledige UI is in het Nederlands (BE). Datums in formaat `dd/MM/yyyy`,
bedragen in euro met Belgisch formaat: `€ 1.234,56`.

## Roadmap

Zie de build-spec voor de milestones (1 t.e.m. 12). Deze repository staat
momenteel op milestone 1: project setup.

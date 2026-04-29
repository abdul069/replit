# Creadmin Hub — agent guidance

Project conventions:

- **Taal**: alle UI-tekst en commentaar in Nederlands (BE).
- **TypeScript strict**, geen `any` types — gebruik `unknown` als laatste redmiddel.
- **Server Components** by default; alleen `"use client"` waar nodig (state, events).
- **Forms**: `react-hook-form` + `zod` schemas.
- **API**: tRPC v11 — alle inputs gevalideerd via zod.
- **Supabase**: gebruik `@/lib/supabase/server` in Server Components / Route Handlers, `@/lib/supabase/client` alleen in Client Components.
- **Bedragen** altijd via `formatEuro()` uit `@/lib/utils/format` (Belgisch formaat).
- **Datums** altijd via `formatDatumBE()` (`dd/MM/yyyy`).
- **Geen emojis in UI** tenzij expliciet gevraagd.

Stack: Next.js 15 · Tailwind v4 · shadcn/ui · Supabase · tRPC v11 · TanStack Query · Inngest · Anthropic Claude · date-fns (`nl-BE`).

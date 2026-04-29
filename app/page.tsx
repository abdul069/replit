import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-12 px-6 py-24">
      <div className="flex max-w-2xl flex-col items-center gap-6 text-center">
        <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium tracking-wide uppercase text-muted-foreground">
          CreaTax · Belgi&euml;
        </span>
        <h1 className="text-balance text-5xl font-semibold tracking-tight text-foreground">
          Creadmin Hub
        </h1>
        <p className="text-pretty text-lg leading-7 text-muted-foreground">
          Centrale werklaag boven uw boekhoudpakketten. Afsluiting, compliance,
          AI-analyse en klantcommunicatie &mdash; in &eacute;&eacute;n omgeving.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/login"
          className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
        >
          Inloggen kantoor
        </Link>
        <Link
          href="/klant/login"
          className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          Klantportaal
        </Link>
      </div>

      <p className="bedrag text-sm text-muted-foreground">&euro; 1.234,56</p>
    </main>
  );
}

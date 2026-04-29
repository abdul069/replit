import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { ZodError } from "zod";
import type { FetchCreateContextFnOptions } from "@trpc/server/adapters/fetch";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function createTRPCContext(opts?: FetchCreateContextFnOptions) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return {
    supabase,
    user,
    headers: opts?.req.headers,
  };
}

export type Context = Awaited<ReturnType<typeof createTRPCContext>>;

const t = initTRPC.context<Context>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError:
          error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: "Niet ingelogd" });
  }
  return next({
    ctx: { ...ctx, user: ctx.user },
  });
});

export const kantoorProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  const { data: profile } = await ctx.supabase
    .from("profile")
    .select("rol")
    .eq("id", ctx.user.id)
    .maybeSingle();

  if (!profile || (profile.rol !== "admin" && profile.rol !== "medewerker")) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Alleen kantoormedewerkers hebben toegang",
    });
  }
  return next({ ctx: { ...ctx, profile } });
});

export const klantProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  const { data: profile } = await ctx.supabase
    .from("profile")
    .select("rol, klant_dossier_id")
    .eq("id", ctx.user.id)
    .maybeSingle();

  if (!profile || profile.rol !== "klant") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Alleen klantgebruikers hebben toegang",
    });
  }
  return next({ ctx: { ...ctx, profile } });
});

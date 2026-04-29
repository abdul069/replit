import { createTRPCRouter, publicProcedure } from "@/lib/trpc/server";

export const appRouter = createTRPCRouter({
  health: publicProcedure.query(() => ({
    ok: true,
    timestamp: new Date().toISOString(),
  })),
});

export type AppRouter = typeof appRouter;

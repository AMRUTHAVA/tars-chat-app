import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

/* =========================
   GET USER BY CLERK ID
========================= */

export const getUser = query({
  args: {
    clerkId: v.string(),
  },

  handler: async (ctx, args) => {
    return await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("clerkId"), args.clerkId))
      .first();
  },
});
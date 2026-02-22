import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createConversation = mutation({
  args: {
    userId: v.id("users"),
  },

  handler: async (ctx, args) => {
    await ctx.db.insert("conversations", {
      userId: args.userId,
      title: "New Chat",
      createdAt: Date.now(),
    });
  },
});

export const getConversations = query({
  args: {
    userId: v.id("users"),
  },

  handler: async (ctx, args) => {
    return await ctx.db
      .query("conversations")
      .filter((q) => q.eq(q.field("userId"), args.userId))
      .collect();
  },
});
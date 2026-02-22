import { action } from "./_generated/server";
import { v } from "convex/values";
import OpenAI from "openai";

export const generateReply = action({
  args: {
    message: v.string(),
  },

  handler: async (ctx, args) => {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: args.message,
        },
      ],
    });

    return response.choices[0].message.content;
  },
});
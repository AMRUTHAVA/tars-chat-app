"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function Home() {
  const { user } = useUser();

  const convexUser = useQuery(
    api.users.getUser,
    user ? { clerkId: user.id } : "skip"
  );

  const conversations = useQuery(
    api.conversations.getConversations,
    convexUser ? { userId: convexUser._id } : "skip"
  );

  const createConversation = useMutation(
    api.conversations.createConversation
  );

  const handleNewChat = async () => {
    if (!convexUser) return;

    await createConversation({
      userId: convexUser._id,
    });
  };

  return (
    <div>
      <h1>TARS Chat Dashboard</h1>

      <button onClick={handleNewChat}>+ New Chat</button>

      {conversations?.map((chat) => (
        <p key={chat._id}>{chat.title}</p>
      ))}
    </div>
  );
}
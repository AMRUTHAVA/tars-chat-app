"use client";

import { useParams } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { useQuery, useMutation, useAction } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useState } from "react";

export default function ChatPage() {
  const params = useParams();
  const conversationId =
    params.id as Id<"conversations">;

  const { user } = useUser();
  const [message, setMessage] = useState("");

  /* GET USER */
  const convexUser = useQuery(
    api.users.getUser,
    user ? { clerkId: user.id } : "skip"
  );

  /* GET MESSAGES */
  const messages = useQuery(
    api.messages.getMessages,
    convexUser ? { conversationId } : "skip"
  );

  /* MUTATION */
  const sendMessage = useMutation(api.messages.sendMessage);

  /* AI ACTION */
  const generateReply =
    useAction(api.ai.generateReply);

  const handleSend = async () => {
    if (!convexUser || !message) return;

    const text = message;

    await sendMessage({
      conversationId,
      senderId: convexUser._id,
      content: text,
    });

    setMessage("");

    const aiReply = await generateReply({
      message: text,
    });

    await sendMessage({
      conversationId,
      senderId: convexUser._id,
      content: aiReply ?? "",
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>TARS Chat</h2>

      {messages?.map((msg) => (
        <p key={msg._id}>
          {msg.content}
        </p>
      ))}

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={handleSend}>
        Send
      </button>
    </div>
  );
}
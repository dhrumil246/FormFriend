import * as React from "react";
import { cn } from "@/utils/cn";

export type ChatRole = "user" | "assistant" | "system";

export type ChatMessageProps = {
  role: ChatRole;
  content: string;
  timestamp?: string;
};

export function ChatMessage({ role, content, timestamp }: ChatMessageProps) {
  return (
    <div
      className={cn(
        "chat-message",
        role === "user" ? "chat-message--user" : "chat-message--assistant"
      )}
    >
      <div className="chat-message__bubble">
        <p className="chat-message__content">{content}</p>
        {timestamp ? (
          <span className="chat-message__timestamp">{timestamp}</span>
        ) : null}
      </div>
    </div>
  );
}

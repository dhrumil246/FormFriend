import * as React from "react";
import { ChatMessage, type ChatMessageProps } from "./ChatMessage";

export type ChatContainerProps = {
  messages: ChatMessageProps[];
  emptyState?: React.ReactNode;
};

export function ChatContainer({ messages, emptyState }: ChatContainerProps) {
  if (messages.length === 0) {
    return <div className="chat-empty">{emptyState ?? "No messages yet"}</div>;
  }

  return (
    <div className="chat-container">
      {messages.map((message, index) => (
        <ChatMessage key={`${message.role}-${index}`} {...message} />
      ))}
    </div>
  );
}

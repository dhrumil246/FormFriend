"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export type ChatInputProps = {
  onSend: (message: string) => void;
  placeholder?: string;
  isSending?: boolean;
};

export function ChatInput({
  onSend,
  placeholder = "Type your message",
  isSending,
}: ChatInputProps) {
  const [value, setValue] = React.useState("");

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed) {
      return;
    }
    onSend(trimmed);
    setValue("");
  };

  return (
    <div className="chat-input">
      <Input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
      />
      <Button
        type="button"
        onClick={handleSend}
        isLoading={isSending}
        aria-label="Send message"
      >
        Send
      </Button>
    </div>
  );
}

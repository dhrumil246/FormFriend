"use client";

import * as React from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Input } from "@/components/ui/Input";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { ChatContainer } from "@/components/chat/ChatContainer";
import { ChatInput } from "@/components/chat/ChatInput";
import { TypingIndicator } from "@/components/chat/TypingIndicator";
import { FieldStatus } from "@/components/forms/FieldStatus";
import { FormProgress } from "@/components/forms/FormProgress";
import { ValidationAlert } from "@/components/forms/ValidationAlert";

const sampleMessages = [
  {
    role: "assistant" as const,
    content: "Hi! I can help you complete the form.",
    timestamp: "09:12",
  },
  {
    role: "user" as const,
    content: "Great, let's start with my contact info.",
    timestamp: "09:12",
  },
];

const progressSteps = [
  { id: "contact", label: "Contact", status: "complete" as const },
  { id: "details", label: "Details", status: "active" as const },
  { id: "review", label: "Review", status: "pending" as const },
];

export function ComponentShowcase() {
  const [lastMessage, setLastMessage] = React.useState<string | null>(null);

  return (
    <div className="showcase">
      <section className="showcase__section">
        <h2 className="showcase__title">UI Primitives</h2>
        <div className="showcase__grid">
          <Card
            title="Button"
            description="Primary/secondary variants"
            footer={<Button size="sm">Primary action</Button>}
          >
            <div className="showcase__row">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
          </Card>
          <Card title="Inputs" description="Controlled inputs with errors">
            <div className="showcase__stack">
              <Input placeholder="Full name" />
              <Input placeholder="Email" error="Invalid email" />
              <Select defaultValue="">
                <option value="" disabled>
                  Select role
                </option>
                <option value="frontend">Frontend</option>
                <option value="backend">Backend</option>
              </Select>
              <Textarea placeholder="Additional notes" rows={3} />
              <ErrorMessage message="Please fix the highlighted fields." />
            </div>
          </Card>
          <Card title="Badges & Loading" description="Status hints">
            <div className="showcase__row">
              <Badge>Neutral</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
              <Badge variant="info">Info</Badge>
            </div>
            <div className="showcase__row">
              <LoadingSpinner />
              <span className="text-sm text-zinc-500">Loading data…</span>
            </div>
          </Card>
        </div>
      </section>

      <section className="showcase__section">
        <h2 className="showcase__title">Chat</h2>
        <div className="showcase__grid">
          <Card title="Conversation" description="Message history">
            <ChatContainer messages={sampleMessages} />
            <TypingIndicator className="mt-4" />
          </Card>
          <Card title="Chat input" description="Send messages">
            <ChatInput
              onSend={(message) => setLastMessage(message)}
              placeholder="Ask me to fill a field"
            />
            {lastMessage ? (
              <p className="mt-3 text-sm text-zinc-500">
                Last sent: {lastMessage}
              </p>
            ) : null}
          </Card>
        </div>
      </section>

      <section className="showcase__section">
        <h2 className="showcase__title">Form Status</h2>
        <div className="showcase__grid">
          <Card title="Progress" description="Completion status">
            <FormProgress steps={progressSteps} />
          </Card>
          <Card title="Field status" description="Individual fields">
            <div className="showcase__stack">
              <FieldStatus
                label="Full name"
                status="complete"
                hint="Captured"
              />
              <FieldStatus label="Phone" status="pending" hint="Optional" />
              <FieldStatus
                label="Email"
                status="error"
                hint="Missing @ symbol"
              />
              <FieldStatus
                label="Availability"
                status="warning"
                hint="Consider adding details"
              />
            </div>
          </Card>
          <Card title="Validation alerts" description="Form-level feedback">
            <ValidationAlert
              title="Fix the following"
              variant="error"
              messages={["Email is invalid", "Phone is required"]}
            />
            <div className="mt-4">
              <ValidationAlert
                title="Warnings"
                variant="warning"
                messages={["Availability is empty"]}
              />
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}

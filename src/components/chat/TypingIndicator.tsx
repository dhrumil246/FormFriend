import * as React from "react";
import { cn } from "@/utils/cn";

export type TypingIndicatorProps = React.HTMLAttributes<HTMLDivElement> & {
  label?: string;
};

export function TypingIndicator({
  className,
  label = "Assistant is typing",
  ...props
}: TypingIndicatorProps) {
  return (
    <div className={cn("typing-indicator", className)} {...props}>
      <span className="sr-only">{label}</span>
      <span className="typing-indicator__dot" />
      <span className="typing-indicator__dot" />
      <span className="typing-indicator__dot" />
    </div>
  );
}

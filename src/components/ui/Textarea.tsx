import * as React from "react";
import { cn } from "@/utils/cn";

export type TextareaProps =
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    error?: string;
  };

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn("ui-textarea", error && "ui-textarea--error", className)}
        aria-invalid={Boolean(error) || undefined}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

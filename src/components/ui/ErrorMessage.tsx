import * as React from "react";
import { cn } from "@/utils/cn";

export type ErrorMessageProps = React.HTMLAttributes<HTMLParagraphElement> & {
  message?: string;
};

export function ErrorMessage({
  className,
  message,
  children,
  ...props
}: ErrorMessageProps) {
  const content = message ?? children;
  if (!content) {
    return null;
  }
  return (
    <p className={cn("ui-error", className)} role="alert" {...props}>
      {content}
    </p>
  );
}

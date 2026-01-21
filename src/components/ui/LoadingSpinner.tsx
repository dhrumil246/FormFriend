import * as React from "react";
import { cn } from "@/utils/cn";

export type LoadingSpinnerProps = React.HTMLAttributes<HTMLSpanElement> & {
  label?: string;
};

export function LoadingSpinner({
  className,
  label = "Loading",
  ...props
}: LoadingSpinnerProps) {
  return (
    <span className={cn("ui-spinner", className)} {...props}>
      <span className="sr-only">{label}</span>
    </span>
  );
}

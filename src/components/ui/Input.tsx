import * as React from "react";
import { cn } from "@/utils/cn";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn("ui-input", error && "ui-input--error", className)}
        aria-invalid={Boolean(error) || undefined}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

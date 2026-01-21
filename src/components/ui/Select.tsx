import * as React from "react";
import { cn } from "@/utils/cn";

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  error?: string;
};

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, children, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn("ui-select", error && "ui-select--error", className)}
        aria-invalid={Boolean(error) || undefined}
        {...props}
      >
        {children}
      </select>
    );
  }
);

Select.displayName = "Select";

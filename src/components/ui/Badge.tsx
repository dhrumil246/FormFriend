import * as React from "react";
import { cn } from "@/utils/cn";

export type BadgeVariant = "neutral" | "success" | "warning" | "error" | "info";
export type BadgeSize = "sm" | "md";

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
  size?: BadgeSize;
};

export function Badge({
  className,
  variant = "neutral",
  size = "md",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn("ui-badge", `ui-badge--${variant}`, `ui-badge--${size}`, className)}
      {...props}
    />
  );
}

import * as React from "react";
import { cn } from "@/utils/cn";

export type CardVariant = "default" | "subtle" | "outline";
export type CardSize = "sm" | "md" | "lg";

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  title?: string;
  description?: string;
  footer?: React.ReactNode;
  variant?: CardVariant;
  size?: CardSize;
};

export function Card({
  className,
  title,
  description,
  footer,
  variant = "default",
  size = "md",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn("ui-card", `ui-card--${variant}`, `ui-card--${size}`, className)}
      {...props}
    >
      {title || description ? (
        <div className="ui-card__header">
          {title ? <h3 className="ui-card__title">{title}</h3> : null}
          {description ? (
            <p className="ui-card__description">{description}</p>
          ) : null}
        </div>
      ) : null}
      <div className="ui-card__content">{children}</div>
      {footer ? <div className="ui-card__footer">{footer}</div> : null}
    </div>
  );
}

import * as React from "react";
import { cn } from "@/utils/cn";

export type ValidationAlertVariant = "error" | "warning" | "info" | "success";

export type ValidationAlertProps = {
  title: string;
  variant?: ValidationAlertVariant;
  messages?: string[];
};

export function ValidationAlert({
  title,
  variant = "error",
  messages = [],
}: ValidationAlertProps) {
  return (
    <div className={cn("ui-alert", `ui-alert--${variant}`)} role="alert">
      <div className="ui-alert__title">{title}</div>
      {messages.length > 0 ? (
        <ul className="ui-alert__list">
          {messages.map((message, index) => (
            <li key={`${variant}-${index}`}>{message}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

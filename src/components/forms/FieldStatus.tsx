import * as React from "react";
import { cn } from "@/utils/cn";

export type FieldStatusType = "complete" | "pending" | "error" | "warning";

export type FieldStatusProps = {
  label: string;
  status: FieldStatusType;
  hint?: string;
};

export function FieldStatus({ label, status, hint }: FieldStatusProps) {
  return (
    <div className={cn("field-status", `field-status--${status}`)}>
      <div className="field-status__label">{label}</div>
      <div className="field-status__pill">{status}</div>
      {hint ? <div className="field-status__hint">{hint}</div> : null}
    </div>
  );
}

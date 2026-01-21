import * as React from "react";
import { cn } from "@/utils/cn";

export type FormStepStatus = "complete" | "active" | "pending";

export type FormStep = {
  id: string;
  label: string;
  status: FormStepStatus;
};

export type FormProgressProps = {
  steps: FormStep[];
  title?: string;
};

export function FormProgress({ steps, title = "Progress" }: FormProgressProps) {
  return (
    <aside className="form-progress">
      <h3 className="form-progress__title">{title}</h3>
      <ol className="form-progress__list">
        {steps.map((step) => (
          <li
            key={step.id}
            className={cn(
              "form-progress__item",
              `form-progress__item--${step.status}`
            )}
          >
            <span className="form-progress__indicator" />
            <span className="form-progress__label">{step.label}</span>
          </li>
        ))}
      </ol>
    </aside>
  );
}

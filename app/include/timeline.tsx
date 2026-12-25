import type { ReactNode } from "react";

type ProcessStep = {
  title: string;
  description: ReactNode;
};

type ProcessTimelineProps = {
  titleId: string;
  title: string;
  ariaLabel: string;
  steps: ProcessStep[];
};

export default function Timeline({
  titleId,
  title,
  ariaLabel,
  steps,
}: ProcessTimelineProps) {
  return (
    <section className="migration-process" aria-labelledby={titleId}>
      <header className="migration-process-heading">
        <span className="section-eyebrow">THE PROCESS</span>
        <h2 id={titleId}>{title}</h2>
      </header>

      <ol className="migration-timeline" aria-label={ariaLabel}>
        {steps.map((step, index) => (
          <li className="migration-timeline-step" key={step.title}>
            <span className="migration-timeline-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

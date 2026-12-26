import type { ReactNode } from "react";

export default function Timeline(properties: {
    titleId: string;
    title: string;
    ariaLabel: string;
    steps: {
        title: string;
        description: ReactNode;
    }[];
}) {
    return (
        <section className="migration-process" aria-labelledby={properties.titleId}>
            <header className="migration-process-heading">
                <span className="section-eyebrow">THE PROCESS</span>
                <h2 id={properties.titleId}>{properties.title}</h2>
            </header>
            <ol className="migration-timeline" aria-label={properties.ariaLabel}>
                {properties.steps.map(({title, description}, index) => (
                    <li className="migration-timeline-step" key={title}>
                        <span className="migration-timeline-number" aria-hidden="true">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                            <h3>{title}</h3>
                            <p>{description}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}

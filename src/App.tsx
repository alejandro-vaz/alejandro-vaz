import React, {useState} from 'react';

const fileSteps = [1, 2, 3, 5, 8, 12, 16, 24, 32, 48, 64, 80, 100];
const lineSteps = [25, 50, 75, 100, 150, 200, 300, 450, 600, 850, 1100, 1400, 1800, 2300, 2900, 3600, 4300, 5000];
const warrantyOptions = [
    {label: '1 week', multiplier: 1},
    {label: '2 weeks', multiplier: 1.1},
    {label: '1 month', multiplier: 1.25},
    {label: '3 months', multiplier: 1.5},
    {label: '6 months', multiplier: 2},
    {label: '9 months', multiplier: 2.5},
    {label: '1 year', multiplier: 3},
    {label: '2 years', multiplier: 4},
    {label: '3 years', multiplier: 5},
] as const;

const complexityLevels = [
    {id: 'low', label: 'Low', multiplier: 0.25, note: 'Straightforward code'},
    {id: 'medium', label: 'Medium', multiplier: 0.5, note: 'Some dependencies'},
    {id: 'high', label: 'High', multiplier: 1, note: 'Complex behavior'},
] as const;

const deliverables = [
    {title: 'Main implementation', description: 'The migrated functionality implemented in Rust.'},
    {title: 'CI + build workflow', description: 'Build and continuous integration setup for the Rust code.'},
    {title: 'Testing', description: 'Tests to check behavior and catch regressions.'},
    {title: 'Benchmarking', description: 'Benchmarks to measure and track performance.'},
    {title: 'Fuzzing', description: 'Fuzz targets to exercise edge cases and unexpected input.'},
    {title: 'Documentation', description: 'Setup, usage, and migration notes for the delivered code.'},
];

type Complexity = (typeof complexityLevels)[number]['id'];

const emailAddress = 'alejandro.vaz.myt@gmail.com';

function formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 2,
    }).format(value);
}

export default function App(): React.ReactNode {
    const [fileStep, setFileStep] = useState(3);
    const [lineStep, setLineStep] = useState(5);
    const [warrantyStep, setWarrantyStep] = useState(1);
    const [complexity, setComplexity] = useState<Complexity>('medium');

    const files = fileSteps[fileStep];
    const linesPerFile = lineSteps[lineStep];
    const warranty = warrantyOptions[warrantyStep];
    const selectedComplexity = complexityLevels.find((level) => level.id === complexity) ?? complexityLevels[1];
    const estimate = files * linesPerFile * selectedComplexity.multiplier * warranty.multiplier;
    const estimatedDays = Math.ceil((files * selectedComplexity.multiplier * linesPerFile) / 100);
    const contactBody = [
        'Hi Alejandro,',
        '',
        'I would like to talk about a C/C++ to Rust migration.',
        `Estimate: ${formatCurrency(estimate)} USD`,
        `Files: ${files}`,
        `Approx. lines per file: ${linesPerFile.toLocaleString('en-US')}`,
        `Complexity: ${selectedComplexity.label}`,
        `Bug-fix warranty: ${warranty.label}`,
        `Estimated time: ${estimatedDays} days`,
        '',
        'Project details:',
    ].join('\n');
    const contactHref = `mailto:${emailAddress}?subject=${encodeURIComponent('C/C++ to Rust migration')}&body=${encodeURIComponent(contactBody)}`;

    return (
        <div className="site-shell">
            <main id="top">
                <section className="hero" aria-labelledby="hero-heading">
                    <div className="hero-copy">
                        <p className="eyebrow"><span className="eyebrow-dot" /> C / C++ → RUST MIGRATION</p>
                        <h1 id="hero-heading">Move your C or C++ code to <span>Rust.</span></h1>
                        <p className="hero-lede">Keep the parts that work. Replace the parts that keep you up at night. I help teams migrate systems code to Rust in clear, reviewable steps.</p>
                        <a className="text-cta" href="#estimate">Calculate your project <span aria-hidden="true">↓</span></a>
                        <p className="hero-caption">A practical path to safer, dependable systems software.</p>
                    </div>

                    <section className="estimate-card" id="estimate" aria-labelledby="estimate-heading">
                        <div className="estimate-card-head">
                            <div>
                                <p className="eyebrow">PROJECT PLANNER</p>
                                <h2 id="estimate-heading">Estimate your migration</h2>
                            </div>
                            <span className="estimate-icon" aria-hidden="true">↗</span>
                        </div>

                        <div className="slider-field">
                            <div className="field-label-row">
                                <label htmlFor="file-count">Number of files</label>
                                <output htmlFor="file-count" className="field-value">{files}</output>
                            </div>
                            <input
                                id="file-count"
                                type="range"
                                min="0"
                                max={fileSteps.length - 1}
                                step="1"
                                value={fileStep}
                                aria-valuetext={`${files} files`}
                                onChange={(event) => setFileStep(Number(event.currentTarget.value))}
                            />
                            <div className="range-ends"><span>1 file</span><span>100 files</span></div>
                        </div>

                        <div className="slider-field">
                            <div className="field-label-row">
                                <label htmlFor="line-count">Lines of code per file</label>
                                <output htmlFor="line-count" className="field-value">{linesPerFile.toLocaleString('en-US')}</output>
                            </div>
                            <input
                                id="line-count"
                                type="range"
                                min="0"
                                max={lineSteps.length - 1}
                                step="1"
                                value={lineStep}
                                aria-valuetext={`${linesPerFile.toLocaleString('en-US')} lines per file`}
                                onChange={(event) => setLineStep(Number(event.currentTarget.value))}
                            />
                            <div className="range-ends"><span>25 lines</span><span>5,000 lines</span></div>
                        </div>

                        <div className="slider-field">
                            <div className="field-label-row">
                                <label htmlFor="warranty-period">Bug-fix warranty</label>
                                <output htmlFor="warranty-period" className="field-value">{warranty.label}</output>
                            </div>
                            <input
                                id="warranty-period"
                                type="range"
                                min="0"
                                max={warrantyOptions.length - 1}
                                step="1"
                                value={warrantyStep}
                                aria-valuetext={`${warranty.label} bug-fix warranty`}
                                onChange={(event) => setWarrantyStep(Number(event.currentTarget.value))}
                            />
                            <div className="range-ends"><span>1 week</span><span>3 years</span></div>
                        </div>

                        <fieldset className="complexity-field">
                            <legend>Complexity</legend>
                            <div className="complexity-options">
                                {complexityLevels.map((level) => (
                                    <label className={`complexity-option${complexity === level.id ? ' is-selected' : ''}`} key={level.id}>
                                        <input
                                            type="radio"
                                            name="complexity"
                                            value={level.id}
                                            checked={complexity === level.id}
                                            onChange={() => setComplexity(level.id)}
                                        />
                                        <span className="complexity-name">{level.label}</span>
                                    </label>
                                ))}
                            </div>
                        </fieldset>

                        <div className="estimate-total" aria-live="polite" aria-atomic="true">
                            <div className="estimate-metric">
                                <div>
                                    <p className="total-label">Estimated project price</p>
                                    <p className="total-note">A useful starting point for scoping</p>
                                </div>
                                <output className="total-price">{formatCurrency(estimate)}</output>
                            </div>
                            <div className="estimate-time">
                                <span>Estimated time</span>
                                <strong>{estimatedDays} days</strong>
                            </div>
                        </div>
                        <a className="estimate-cta" href={contactHref}>Discuss your estimate <span aria-hidden="true">↗</span></a>
                        <p className="estimate-footnote">Final scope and pricing are confirmed after a quick repository review.</p>
                    </section>
                </section>

                <section className="warranty-note" aria-labelledby="warranty-note-heading">
                    <div className="warranty-note-heading">
                        <p className="eyebrow">BUG-FIX WARRANTY</p>
                        <h2 id="warranty-note-heading">What’s covered</h2>
                    </div>
                    <p>The warranty covers bugs attributable to my migration. It doesn’t cover bugs already present in the original code.</p>
                </section>

                <section className="approach" id="approach" aria-labelledby="approach-heading">
                    <div className="section-intro">
                        <p className="eyebrow">A CALM, CONTROLLED MIGRATION</p>
                        <h2 id="approach-heading">Make the move one solid step at a time.</h2>
                    </div>
                    <div className="approach-grid">
                        <article className="approach-item">
                            <span className="step-number">01</span>
                            <h3>Map the code</h3>
                            <p>Review the codebase, dependencies, and behavior before choosing what to move first.</p>
                        </article>
                        <article className="approach-item">
                            <span className="step-number">02</span>
                            <h3>Translate with care</h3>
                            <p>Port in manageable pieces, keeping interfaces and project priorities in view.</p>
                        </article>
                        <article className="approach-item">
                            <span className="step-number">03</span>
                            <h3>Prove each step</h3>
                            <p>Use your tests and review process to check behavior as Rust takes over.</p>
                        </article>
                    </div>
                </section>

                <section className="deliverables" aria-labelledby="deliverables-heading">
                    <div className="section-intro">
                        <p className="eyebrow">WHAT’S DELIVERED</p>
                        <h2 id="deliverables-heading">Everything needed to build, test, and maintain the Rust code.</h2>
                    </div>
                    <div className="deliverables-grid">
                        {deliverables.map((item, index) => (
                            <article className="deliverable-card" key={item.title}>
                                <span className="deliverable-number">0{index + 1}</span>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="closing-cta" aria-labelledby="closing-heading">
                    <div>
                        <p className="eyebrow">READY WHEN YOU ARE</p>
                        <h2 id="closing-heading">Let’s plan your move to Rust.</h2>
                        <p>Send me a few details about the codebase, and we can work out a sensible first step.</p>
                    </div>
                    <a className="closing-button" href={`mailto:${emailAddress}?subject=${encodeURIComponent('C/C++ to Rust migration')}`}>Talk to Alejandro <span aria-hidden="true">↗</span></a>
                </section>
            </main>

            <footer className="site-footer">
                <a className="footer-name" href="#top">Alejandro Vaz</a>
                <span>C / C++ to Rust migration</span>
                <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
            </footer>
        </div>
    );
}

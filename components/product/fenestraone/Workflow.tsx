const steps = [
    'Capture lead',
    'Create quote',
    'Send to customer',
    'Customer approves',
    'Job assigned',
    'Installation',
    'Warranty and support',
];

const Workflow = () => (
    <section className="section">
        <div className="wrap art-split">
            <div className="art-side">
                <span className="eyebrow">How it works</span>
                <h2 data-split>How FenestraOne Works</h2>
                <p data-reveal>One flow. One platform. No confusion.</p>
            </div>
            <ol className="fx-steps">
                {steps.map((s, i) => (
                    <li key={s} data-reveal>
                        <span className="fx-n">{String(i + 1).padStart(2, '0')}</span>
                        <h3>{s}</h3>
                    </li>
                ))}
            </ol>
        </div>
    </section>
);

export default Workflow;

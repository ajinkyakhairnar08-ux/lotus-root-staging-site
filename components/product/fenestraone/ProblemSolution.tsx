const problems = [
    'Manual quotations',
    'Disconnected sales and installation teams',
    'Lost customer data',
    'No visibility after installation',
    'Poor after-sales tracking',
];

const ProblemSolution = () => (
    <section className="section">
        <div className="wrap art-split">
            <div className="art-side">
                <span className="eyebrow">Why it exists</span>
                <h2 data-split>Why FenestraOne Exists</h2>
                <p data-reveal>
                    FenestraOne fixes this by becoming the <strong>single system of record</strong> for your entire operation.
                </p>
            </div>
            <div className="art-copy">
                <article className="card fx-problem" data-reveal>
                    <h3>Why businesses struggle</h3>
                    <p>Fenestration businesses don&rsquo;t fail because of bad products. They struggle because of disconnected systems and operational chaos.</p>
                    <ul className="fx-list">
                        {problems.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                </article>
                <article className="card fx-solution" data-reveal>
                    <h3>Unified operations</h3>
                    <p>Sales, quotation, CRM, job management, and customer support combined into one simple system designed specifically for window and door businesses.</p>
                </article>
            </div>
        </div>
    </section>
);

export default ProblemSolution;

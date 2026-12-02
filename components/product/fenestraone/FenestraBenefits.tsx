import { Layers, Cloud, Lock, UserCog, Plug } from 'lucide-react';

const benefits = [
    'Built specifically for fenestration',
    'Combines CRM + Quotation + Operations',
    'Improves sales speed',
    'Reduces errors',
    'Improves customer experience',
    'Scales with your business',
];

const targetAudience = [
    'Window manufacturers',
    'Door fabricators',
    'uPVC & Aluminium companies',
    'Dealers & installers',
    'Growing fenestration brands',
];

const techSpecs = [
    { icon: Layers, label: 'Modular structure' },
    { icon: UserCog, label: 'Role-based access' },
    { icon: Cloud, label: 'Cloud-based' },
    { icon: Lock, label: 'Secure' },
    { icon: Plug, label: 'Ready for future integrations' },
];

const FenestraBenefits = () => (
    <>
        <section className="section">
            <div className="wrap art-split">
                <div className="art-side">
                    <span className="eyebrow">Why teams choose it</span>
                    <h2 data-split>Why Companies Choose FenestraOne</h2>
                </div>
                <div className="art-copy">
                    <ul className="art-checks" data-reveal>
                        {benefits.map((b) => <li key={b}>{b}</li>)}
                    </ul>
                    <article className="card" data-reveal>
                        <h3>Designed for fenestration businesses</h3>
                        <div className="fx-chips">
                            {targetAudience.map((t) => <span key={t}>{t}</span>)}
                        </div>
                        <p>Whether you&rsquo;re handling 10 projects or 1,000, it scales with you.</p>
                    </article>
                </div>
            </div>
        </section>

        <section className="art-dark-wrap">
            <div className="art-dark">
                <div className="wrap art-split fx-tech">
                    <div className="art-side">
                        <span className="eyebrow">Technology</span>
                        <h2 data-split>Built for Today. Ready for Tomorrow.</h2>
                        <p data-reveal>FenestraOne is not just software; it&rsquo;s a foundation for your future growth. No generic software. No unnecessary complexity.</p>
                    </div>
                    <ul className="fx-spec-grid">
                        {techSpecs.map(({ icon: Icon, label }) => (
                            <li key={label} className="skill" data-reveal>
                                <span className="ico"><Icon aria-hidden="true" /></span>
                                <strong>{label}</strong>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    </>
);

export default FenestraBenefits;

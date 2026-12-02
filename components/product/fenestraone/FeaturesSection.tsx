import {
    Calculator,
    Users,
    HardHat,
    LayoutDashboard,
    ShieldCheck,
    Zap,
    FileText,
    Calendar,
    Bell,
    Settings,
    UserCheck,
    type LucideIcon
} from 'lucide-react';

const features = [
    {
        title: "Smart Quotation & Product Configuration",
        description: "Create accurate, professional quotes in minutes. No more Excel. No more manual calculations.",
        icon: Calculator,
        details: [
            "Configure windows & doors with profiles, glass, hardware",
            "Auto price calculation based on rules",
            "Edit and revise quotes easily",
            "Generate clean, professional PDFs",
            "Maintain full quote history"
        ],
        visualType: "quotation"
    },
    {
        title: "Built-In CRM for Fenestration",
        description: "A CRM designed for how your business works. Everything stays organized — automatically.",
        icon: Users,
        details: [
            "Lead management & Sales pipeline tracking",
            "Customer history & Site visit notes",
            "Follow-ups & reminders",
            "All quotes and jobs linked to the same customer"
        ],
        visualType: "crm"
    },
    {
        title: "Job & Installation Management",
        description: "Once a quote is approved, FenestraOne takes over. Your office and field team stay in sync.",
        icon: HardHat,
        details: [
            "Auto-generated job cards",
            "Installer assignments & Job status tracking",
            "Site photo uploads & Installation notes",
            "Completion tracking"
        ],
        visualType: "job"
    },
    {
        title: "Customer Portal (Built-In)",
        description: "Give your customers transparency and confidence. Reduces calls, improves trust.",
        icon: LayoutDashboard,
        details: [
            "View quotes & Track installation status",
            "Download invoices",
            "View warranty details",
            "Raise service or complaint requests",
            "Submit feedback"
        ],
        visualType: "portal"
    },
    {
        title: "Warranty & After-Sales Support",
        description: "Turn service into a strength. Your after-sales process becomes structured, not reactive.",
        icon: ShieldCheck,
        details: [
            "Warranty tracking per product",
            "Complaint management system",
            "Service request history & Resolution tracking",
            "Internal ticket management"
        ],
        visualType: "warranty"
    },
    {
        title: "Smart Automation (AI-Enabled)",
        description: "FenestraOne uses intelligent automation to save time. No complicated AI.",
        icon: Zap,
        details: [
            "Auto price calculation",
            "Auto job creation & Status updates",
            "Smart reminders",
            "Rule-based validations"
        ],
        visualType: "automation"
    }
];

const FeatureVisual = ({ type }: { type: string }) => {
    switch (type) {
        case 'quotation':
            return (
                <div className="fx-mock fx-mono">
                    <div className="fx-row fx-head"><span>Quote #Q-2024-001</span><b>Draft</b></div>
                    <div className="fx-row"><span>Item: Sliding Window (2000x1500)</span><span>&pound;450.00</span></div>
                    <div className="fx-row"><span>Glass: 24mm Toughened Low-E</span><span>&pound;120.00</span></div>
                    <div className="fx-row"><span>Hardware: Chrome Handle</span><span>&pound;35.00</span></div>
                    <div className="fx-row fx-total"><span>Total</span><b>&pound;605.00</b></div>
                </div>
            );
        case 'crm':
            return (
                <div className="fx-mock">
                    {['John Smith', 'Sarah Williams', 'Estate Projects Ltd'].map((name, i) => (
                        <div key={name} className="fx-person">
                            <span className="fx-av">{name.charAt(0)}</span>
                            <span><strong>{name}</strong><small>Last contact: {i + 1} days ago</small></span>
                            <em>{i === 0 ? 'Lead' : i === 1 ? 'Quote Sent' : 'Contract'}</em>
                        </div>
                    ))}
                </div>
            );
        case 'job':
            return (
                <div className="fx-mock fx-tiles">
                    <div className="fx-tile wide"><Calendar aria-hidden="true" /><span>Installation: Mon, 12th Aug</span></div>
                    <div className="fx-tile"><small>Progress</small><strong>75%</strong></div>
                    <div className="fx-tile"><small>Team</small><strong>3 installers</strong></div>
                </div>
            );
        case 'portal':
            return (
                <div className="fx-mock">
                    <div className="fx-welcome"><strong>Welcome, David</strong><small>Your installation is scheduled.</small></div>
                    <div className="fx-tiles three">
                        {['Quote', 'Invoice', 'Warranty'].map((t) => (
                            <div key={t} className="fx-tile"><FileText aria-hidden="true" /><small>{t}</small></div>
                        ))}
                    </div>
                </div>
            );
        case 'warranty':
            return (
                <div className="fx-mock">
                    <div className="fx-welcome"><ShieldCheck aria-hidden="true" /><strong>Active Warranty</strong></div>
                    <div className="fx-row"><span><UserCheck aria-hidden="true" /> Product ID</span><b>WIN-2488-X</b></div>
                    <div className="fx-row"><span><Calendar aria-hidden="true" /> Expires</span><b>Aug 2034</b></div>
                </div>
            );
        case 'automation':
            return (
                <div className="fx-mock">
                    <div className="fx-note"><Bell aria-hidden="true" /><span><strong>Auto-Reminder</strong><small>Sent quote follow-up to Client X</small></span></div>
                    <div className="fx-note"><Settings aria-hidden="true" /><span><strong>System Update</strong><small>Price list updated from CSV</small></span></div>
                </div>
            );
        default:
            return null;
    }
};

const FeaturesSection = () => (
    <section id="features" className="section">
        <div className="wrap">
            <div className="head">
                <div>
                    <span className="eyebrow">Features</span>
                    <h2 data-split>What You Can Do With FenestraOne</h2>
                </div>
                <p data-reveal>A complete suite of tools integrated into one seamless platform.</p>
            </div>

            <div className="fx-features">
                {features.map((f, i) => {
                    const Icon: LucideIcon = f.icon;
                    return (
                        <article key={f.title} className={`fx-feature${i % 2 ? ' flip' : ''}`}>
                            <div className="fx-visual" data-reveal>
                                <span className="ico"><Icon aria-hidden="true" /></span>
                                <FeatureVisual type={f.visualType} />
                            </div>
                            <div className="fx-text">
                                <span className="eyebrow">Feature {String(i + 1).padStart(2, '0')}</span>
                                <h3 data-reveal>{f.title}</h3>
                                <p data-reveal>{f.description}</p>
                                <ul className="art-checks" data-reveal>
                                    {f.details.map((d) => <li key={d}>{d}</li>)}
                                </ul>
                            </div>
                        </article>
                    );
                })}
            </div>
        </div>
    </section>
);

export default FeaturesSection;

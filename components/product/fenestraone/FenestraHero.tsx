import PageHero from '@/components/lr/PageHero';

const FenestraHero = () => (
    <PageHero
        eyebrow="One stop solution for the fenestration industry"
        title="Fenestration Business Management Software"
        highlight="Management Software"
        crumb="FenestraOne"
        image="resi"
        lead="The all-in-one business platform for window and door companies. From quotation to installation to after-sales, manage everything in one place with software built for the fenestration industry."
        actions={[
            { label: 'Book a Demo', href: '/contact' },
            { label: 'Explore Features', href: '#features', variant: 'light' },
        ]}
    >
        <div className="feature glass metric" data-reveal>
            <p className="fx-card-t">Why teams switch</p>
            <ul>
                <li>Replace spreadsheets with smart quotes</li>
                <li>Unify scattered apps into one platform</li>
                <li>Eliminate chaos and gain total control</li>
            </ul>
        </div>
    </PageHero>
);

export default FenestraHero;

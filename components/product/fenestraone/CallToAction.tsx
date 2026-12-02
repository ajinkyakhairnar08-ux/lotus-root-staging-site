import Image from 'next/image';
import Btn from '@/components/lr/Btn';

const CallToAction = () => (
    <section className="cta" aria-labelledby="fx-cta">
        <div className="cta-in">
            <span className="cimg"><Image src="/images/lr/cranes.webp" alt="" fill sizes="100vw" data-parallax /></span>
            <div>
                <h2 id="fx-cta" data-split>Run Your Fenestration Business the Smart Way</h2>
                <p>Stop juggling tools. Start managing your business from one powerful platform. FenestraOne: one stop solution for the fenestration industry.</p>
                <div className="actions">
                    <Btn href="/contact" variant="accent">Talk to Sales</Btn>
                    <Btn href="https://wa.me/447833818001" variant="light">WhatsApp Us</Btn>
                </div>
            </div>
        </div>
    </section>
);

export default CallToAction;

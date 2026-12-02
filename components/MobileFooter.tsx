import { Phone, MessageCircle } from 'lucide-react';
import { Mail } from 'lucide-react';
import ContactBtn from '@/components/lr/ContactBtn';

// Sticky three-action bar, phones only (see .mbar in app/lr.css).
export default function MobileFooter() {
  return (
    <div className="mbar" role="navigation" aria-label="Quick contact">
      <a href="tel:+447833818001"><Phone aria-hidden="true" />Call</a>
      <ContactBtn className="" plain><Mail aria-hidden="true" />Get in touch</ContactBtn>
      <a href="https://wa.me/447833818001" target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />WhatsApp</a>
    </div>
  );
}

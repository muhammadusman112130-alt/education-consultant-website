import { ArrowRight } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import './ContactFAQCTA.css';

function ContactFAQCTA() {
  return (
    <section className="contact-faq-cta" aria-label="FAQ Preview Link">
      <Container>
        <div className="contact-faq-cta__box">
          <div className="contact-faq-cta__content">
            <p className="contact-faq-cta__eyebrow">COMMON ANSWERS</p>
            <h2 className="contact-faq-cta__title">Have a Common Question?</h2>
            <p className="contact-faq-cta__text">
              Check our frequently asked questions before contacting us.
            </p>
          </div>

          <div className="contact-faq-cta__action">
            <Button
              to="/faq"
              variant="dark"
              size="md"
              icon={<ArrowRight size={16} />}
            >
              View FAQs
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ContactFAQCTA;

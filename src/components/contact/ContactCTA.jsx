import { ArrowRight } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import './ContactCTA.css';

function ContactCTA() {
  return (
    <section className="contact-cta" aria-label="Free Consultation">
      <Container>
        <Reveal className="contact-cta__inner">
          <div className="contact-cta__content">
            <p className="contact-cta__eyebrow">PERSONALIZED GUIDANCE</p>
            <h2 className="contact-cta__title">Need More Personalized Guidance?</h2>
            <p className="contact-cta__description">
              Tell us about your academic background and study goals through our
              free consultation form.
            </p>
          </div>

          <div className="contact-cta__action">
            <Button
              to="/consultation"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Get Free Consultation
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default ContactCTA;

import { ArrowRight } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import './FAQCTA.css';

function FAQCTA() {
  return (
    <section className="faq-cta" aria-label="Consultation and Contact Support">
      <Container>
        <Reveal className="faq-cta__inner">
          <div className="faq-cta__content">
            <p className="faq-cta__eyebrow">PERSONAL ASSISTANCE</p>
            <h2 className="faq-cta__title">Still Have Questions?</h2>
            <p className="faq-cta__description">
              If you cannot find the information you need, you can contact our
              team or request a free consultation.
            </p>
          </div>

          <div className="faq-cta__actions">
            <Button
              to="/consultation"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Get Free Consultation
            </Button>
            <Button to="/contact" variant="outline-light" size="lg">
              Contact Us
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default FAQCTA;

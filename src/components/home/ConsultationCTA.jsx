import { ArrowRight } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import './ConsultationCTA.css';

function ConsultationCTA({
  eyebrow = 'START YOUR APPLICATION',
  title = 'Ready to start your journey?',
  description = 'Tell us about your study goals and get initial guidance from our education consultants.',
  buttonLabel = 'Get Free Consultation',
}) {
  return (
    <section className="consultation-cta" aria-label="Free Consultation">
      <Container>
        <Reveal className="consultation-cta__inner">
          <div className="consultation-cta__content">
            <p className="consultation-cta__eyebrow">{eyebrow}</p>
            <h2 className="consultation-cta__title">{title}</h2>
            <p className="consultation-cta__description">{description}</p>
          </div>

          <div className="consultation-cta__action">
            <Button
              to="/consultation"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              {buttonLabel}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default ConsultationCTA;

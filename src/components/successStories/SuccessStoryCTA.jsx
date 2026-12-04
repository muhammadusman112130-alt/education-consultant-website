import { ArrowRight } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import './SuccessStoryCTA.css';

function SuccessStoryCTA() {
  return (
    <section className="story-cta" aria-label="Plan Your Study Abroad Journey">
      <Container>
        <Reveal className="story-cta__inner">
          <div className="story-cta__content">
            <p className="story-cta__eyebrow">YOUR JOURNEY STARTS HERE</p>
            <h2 className="story-cta__title">
              Ready to Plan Your Own Study Abroad Journey?
            </h2>
            <p className="story-cta__description">
              Explore your options and speak with our team about your goals.
            </p>
          </div>

          <div className="story-cta__actions">
            <Button
              to="/consultation"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Get Free Consultation
            </Button>
            <Button to="/programs" variant="outline-light" size="lg">
              Explore Programs
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default SuccessStoryCTA;

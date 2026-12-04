import { ArrowRight } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import './AboutCTA.css';

function AboutCTA() {
  return (
    <section className="about-cta" aria-label="Consultation and Destinations Call to Action">
      <Container>
        <Reveal className="about-cta__inner">
          <div className="about-cta__content">
            <p className="about-cta__eyebrow">READY TO TAKE THE NEXT STEP?</p>
            <h2 className="about-cta__title">Let&apos;s Start With Your Goals.</h2>
            <p className="about-cta__description">
              Tell us where you want to study and what you want to achieve. We can
              help you understand the next steps.
            </p>
          </div>

          <div className="about-cta__actions">
            <Button
              to="/consultation"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Get Free Consultation
            </Button>
            <Button to="/countries" variant="outline-light" size="lg">
              Explore Study Destinations
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default AboutCTA;

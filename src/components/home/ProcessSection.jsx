import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/homeContent';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import './ProcessSection.css';

function ProcessSection() {
  return (
    <section className="process-section" aria-label="Study Abroad Process">
      <Container>
        <Reveal>
          <div className="process-section__header">
            <SectionHeading
              eyebrow="HOW IT WORKS"
              title="From ambition to admission."
              tone="dark"
            />
            <Button
              to="/study-abroad"
              variant="outline-dark"
              size="md"
              icon={<ArrowRight size={16} />}
              className="process-section__all-btn"
            >
              View Complete Process
            </Button>
          </div>
        </Reveal>

        <div className="process-timeline">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal
              key={step.number}
              delay={index * 70}
              className="process-step"
            >
              <div className="process-step__marker-row">
                <span className="process-step__number">{step.number}</span>
                <span className="process-step__line" aria-hidden="true" />
              </div>
              <div className="process-step__card">
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__description">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ProcessSection;

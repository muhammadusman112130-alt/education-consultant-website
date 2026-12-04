import { ArrowRight } from 'lucide-react';
import { ABOUT_HOW_WE_WORK } from '../../data/about';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import './AboutProcess.css';

function AboutProcess() {
  return (
    <section className="about-process" aria-label="How We Work">
      <Container>
        <Reveal>
          <div className="about-process__header">
            <SectionHeading
              eyebrow="HOW WE WORK"
              title="From initial conversation to confident planning."
              tone="dark"
            />
            <Button
              to="/study-abroad"
              variant="outline-dark"
              size="md"
              icon={<ArrowRight size={16} />}
              className="about-process__btn"
            >
              Explore the Full Process
            </Button>
          </div>
        </Reveal>

        <div className="about-process__grid">
          {ABOUT_HOW_WE_WORK.map((step, index) => (
            <Reveal
              key={step.number}
              delay={index * 60}
              className="about-process__step"
            >
              <span className="about-process__num">{step.number}</span>
              <h3 className="about-process__title">{step.title}</h3>
              <p className="about-process__desc">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default AboutProcess;

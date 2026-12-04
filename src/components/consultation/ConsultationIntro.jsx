import { CONSULTATION_INTRO_STEPS } from '../../data/consultation';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './ConsultationIntro.css';

function ConsultationIntro() {
  return (
    <section className="cons-intro" aria-label="What Happens After You Submit">
      <Container>
        <div className="cons-intro__header">
          <SectionHeading
            eyebrow="HOW IT WORKS"
            title="What Happens After You Submit?"
            tone="dark"
          />
        </div>

        <div className="cons-intro__grid">
          {CONSULTATION_INTRO_STEPS.map((step) => (
            <article key={step.number} className="cons-intro__step">
              <span className="cons-intro__num">{step.number}</span>
              <h3 className="cons-intro__title">{step.title}</h3>
              <p className="cons-intro__desc">{step.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ConsultationIntro;

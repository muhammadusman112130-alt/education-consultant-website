import { ArrowRight, Calendar } from 'lucide-react';
import { INTAKE_EXAMPLES } from '../../data/studyAbroad';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import './IntakeInfo.css';

function IntakeInfo() {
  return (
    <section className="sa-intake" aria-label="Important Dates and Intakes">
      <Container>
        <div className="sa-intake__header">
          <SectionHeading
            eyebrow="PLANNING TIMELINE"
            title="Plan Around Your Intake"
            description="Universities across different countries operate distinct intake windows and application deadlines. Check the specific intake and deadline for your selected university and program."
            tone="dark"
          />
          <Button
            to="/programs"
            variant="outline-dark"
            size="md"
            icon={<ArrowRight size={16} />}
            className="sa-intake__btn"
          >
            Explore Programs
          </Button>
        </div>

        <div className="sa-intake__grid">
          {INTAKE_EXAMPLES.map((intake) => (
            <article key={intake.id} className="sa-intake-card">
              <div className="sa-intake-card__top">
                <Calendar size={20} className="sa-intake-card__icon" aria-hidden="true" />
                <span className="sa-intake-card__tag">General Example</span>
              </div>
              <h3 className="sa-intake-card__title">{intake.name}</h3>
              <p className="sa-intake-card__note">{intake.note}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default IntakeInfo;

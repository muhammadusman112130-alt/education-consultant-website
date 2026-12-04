import { Link } from 'react-router-dom';
import { ArrowRight, Clock, GraduationCap } from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import './UniversityPrograms.css';

function UniversityPrograms({ university }) {
  return (
    <section
      id="university-programs"
      className="uni-programs"
      aria-label="Programs at this University"
    >
      <Container>
        <div className="uni-programs__header">
          <SectionHeading
            eyebrow="DEGREE OFFERINGS"
            title="Explore Programs"
            description={`Sample degree tracks associated with ${university.name}.`}
            tone="dark"
          />
          <Button
            to="/programs"
            variant="outline-dark"
            size="md"
            icon={<ArrowRight size={16} />}
            className="uni-programs__all-btn"
          >
            View All Programs
          </Button>
        </div>

        <div className="uni-programs__grid">
          {university.popularPrograms.map((program) => (
            <article key={program.id} className="uni-program-card">
              <div>
                <div className="uni-program-card__tags">
                  <span className="uni-program-card__level">
                    <GraduationCap size={13} aria-hidden="true" />
                    <span>{program.level}</span>
                  </span>
                  <span className="uni-program-card__field">{program.field}</span>
                </div>

                <h3 className="uni-program-card__title">{program.name}</h3>
                <p className="uni-program-card__description">{program.description}</p>
              </div>

              <div className="uni-program-card__footer">
                <span className="uni-program-card__duration">
                  <Clock size={14} aria-hidden="true" />
                  <span>{program.duration}</span>
                </span>

                <Link to="/programs" className="uni-program-card__cta">
                  <span>View Program</span>
                  <ArrowRight
                    size={16}
                    className="uni-program-card__cta-icon"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default UniversityPrograms;

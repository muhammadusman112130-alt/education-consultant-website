import { ArrowRight, BookMarked } from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import './CountryPrograms.css';

function CountryPrograms({ country }) {
  return (
    <section className="country-programs" aria-label="Popular Programs">
      <Container>
        <div className="country-programs__header">
          <SectionHeading
            eyebrow="ACADEMIC DISCIPLINES"
            title="Popular Programs"
            description={`Commonly explored study fields in ${country.name}.`}
            tone="dark"
          />
          <Button
            to="/programs"
            variant="outline-dark"
            size="md"
            icon={<ArrowRight size={16} />}
            className="country-programs__all-btn"
          >
            Explore Programs
          </Button>
        </div>

        <div className="country-programs__grid">
          {country.popularPrograms.map((program) => (
            <div key={program} className="country-programs__card">
              <span className="country-programs__icon" aria-hidden="true">
                <BookMarked size={18} strokeWidth={1.75} />
              </span>
              <h3 className="country-programs__name">{program}</h3>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default CountryPrograms;

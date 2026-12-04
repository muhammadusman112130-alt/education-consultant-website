import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ChevronRight, MapPin } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import './ProgramHero.css';

function ProgramHero({ program }) {
  return (
    <section className="prog-hero" aria-label={program.name}>
      <Container>
        <nav className="prog-hero__breadcrumb" aria-label="Breadcrumb">
          <ol className="prog-hero__breadcrumb-list">
            <li>
              <Link to="/" className="prog-hero__breadcrumb-link">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="prog-hero__breadcrumb-sep">
              <ChevronRight size={14} />
            </li>
            <li>
              <Link to="/programs" className="prog-hero__breadcrumb-link">
                Programs
              </Link>
            </li>
            <li aria-hidden="true" className="prog-hero__breadcrumb-sep">
              <ChevronRight size={14} />
            </li>
            <li className="prog-hero__breadcrumb-current" aria-current="page">
              {program.name}
            </li>
          </ol>
        </nav>

        <div className="prog-hero__content">
          <p className="prog-hero__field">{program.field}</p>

          <h1 className="prog-hero__title">{program.name}</h1>

          <div className="prog-hero__identity">
            <p className="prog-hero__university">
              <Building2 size={16} className="prog-hero__icon" aria-hidden="true" />
              <Link
                to={`/universities/${program.universitySlug}`}
                className="prog-hero__link"
              >
                {program.university}
              </Link>
            </p>
            <p className="prog-hero__location">
              <MapPin size={16} className="prog-hero__icon" aria-hidden="true" />
              <span>{program.city}, </span>
              <Link
                to={`/countries/${program.countrySlug}`}
                className="prog-hero__link"
              >
                {program.country}
              </Link>
            </p>
          </div>

          <div className="prog-hero__meta" aria-label="Program key metadata">
            <span className="prog-hero__chip">{program.degreeLevel}</span>
            <span className="prog-hero__chip">{program.studyMode}</span>
            <span className="prog-hero__chip">{program.duration}</span>
          </div>

          <div className="prog-hero__actions">
            <Button
              to={`/universities/${program.universitySlug}`}
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Explore University
            </Button>
            <Button to="/consultation" variant="outline-light" size="lg">
              Get Free Consultation
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ProgramHero;

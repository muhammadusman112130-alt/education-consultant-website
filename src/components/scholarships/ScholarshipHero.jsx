import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ChevronRight, Globe2 } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import './ScholarshipHero.css';

function ScholarshipHero({ scholarship }) {
  return (
    <section className="sch-hero" aria-label={scholarship.name}>
      <Container>
        <nav className="sch-hero__breadcrumb" aria-label="Breadcrumb">
          <ol className="sch-hero__breadcrumb-list">
            <li>
              <Link to="/" className="sch-hero__breadcrumb-link">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="sch-hero__breadcrumb-sep">
              <ChevronRight size={14} />
            </li>
            <li>
              <Link to="/scholarships" className="sch-hero__breadcrumb-link">
                Scholarships
              </Link>
            </li>
            <li aria-hidden="true" className="sch-hero__breadcrumb-sep">
              <ChevronRight size={14} />
            </li>
            <li className="sch-hero__breadcrumb-current" aria-current="page">
              {scholarship.name}
            </li>
          </ol>
        </nav>

        <div className="sch-hero__content">
          <div className="sch-hero__badges">
            <span className="sch-hero__badge sch-hero__badge--accent">
              {scholarship.scholarshipType}
            </span>
            <span className="sch-hero__badge">{scholarship.degreeLevel}</span>
          </div>

          <h1 className="sch-hero__title">{scholarship.name}</h1>

          <div className="sch-hero__identity">
            <p className="sch-hero__identity-item">
              <Building2 size={16} className="sch-hero__icon" aria-hidden="true" />
              {scholarship.universitySlug ? (
                <Link
                  to={`/universities/${scholarship.universitySlug}`}
                  className="sch-hero__link"
                >
                  {scholarship.university}
                </Link>
              ) : (
                <span>{scholarship.university}</span>
              )}
            </p>

            <p className="sch-hero__identity-item">
              <Globe2 size={16} className="sch-hero__icon" aria-hidden="true" />
              {scholarship.countrySlug ? (
                <Link
                  to={`/countries/${scholarship.countrySlug}`}
                  className="sch-hero__link"
                >
                  {scholarship.country}
                </Link>
              ) : (
                <span>{scholarship.country}</span>
              )}
            </p>
          </div>

          <div className="sch-hero__actions">
            <Button
              href="#official-verification"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Check Official Scholarship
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

export default ScholarshipHero;

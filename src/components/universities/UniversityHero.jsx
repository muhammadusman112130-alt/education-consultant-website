import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, MapPin } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import './UniversityHero.css';

function UniversityHero({ university }) {
  return (
    <section className="uni-hero" aria-label={university.name}>
      <div className="uni-hero__media" aria-hidden="true">
        <img
          src={university.image}
          alt={university.imageAlt || `${university.name} campus grounds`}
          className="uni-hero__image"
        />
        <div className="uni-hero__overlay" />
      </div>

      <Container className="uni-hero__container">
        <nav className="uni-hero__breadcrumb" aria-label="Breadcrumb">
          <ol className="uni-hero__breadcrumb-list">
            <li>
              <Link to="/" className="uni-hero__breadcrumb-link">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="uni-hero__breadcrumb-sep">
              <ChevronRight size={14} />
            </li>
            <li>
              <Link to="/universities" className="uni-hero__breadcrumb-link">
                Universities
              </Link>
            </li>
            <li aria-hidden="true" className="uni-hero__breadcrumb-sep">
              <ChevronRight size={14} />
            </li>
            <li className="uni-hero__breadcrumb-current" aria-current="page">
              {university.name}
            </li>
          </ol>
        </nav>

        <div className="uni-hero__content">
          <p className="uni-hero__location">
            <MapPin size={15} className="uni-hero__location-icon" aria-hidden="true" />
            <span>{university.city}, </span>
            <Link
              to={`/countries/${university.countrySlug}`}
              className="uni-hero__country-link"
            >
              {university.country}
            </Link>
          </p>

          <h1 className="uni-hero__title">{university.name}</h1>

          <p className="uni-hero__description">{university.shortDescription}</p>

          <div className="uni-hero__actions">
            <Button
              href="#university-programs"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Explore Programs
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

export default UniversityHero;

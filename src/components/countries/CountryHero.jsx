import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import './CountryHero.css';

function CountryHero({ country }) {
  return (
    <section className="country-hero" aria-label={country.heroTitle}>
      <div className="country-hero__media" aria-hidden="true">
        <img
          src={country.image}
          alt={country.imageAlt || `University campus scenery in ${country.name}`}
          className="country-hero__image"
        />
        <div className="country-hero__overlay" />
      </div>

      <Container className="country-hero__container">
        <nav className="country-hero__breadcrumb" aria-label="Breadcrumb">
          <ol className="country-hero__breadcrumb-list">
            <li>
              <Link to="/" className="country-hero__breadcrumb-link">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="country-hero__breadcrumb-sep">
              <ChevronRight size={14} />
            </li>
            <li>
              <Link to="/countries" className="country-hero__breadcrumb-link">
                Study Destinations
              </Link>
            </li>
            <li aria-hidden="true" className="country-hero__breadcrumb-sep">
              <ChevronRight size={14} />
            </li>
            <li className="country-hero__breadcrumb-current" aria-current="page">
              {country.name}
            </li>
          </ol>
        </nav>

        <div className="country-hero__content">
          <p className="country-hero__region">{country.region}</p>
          <h1 className="country-hero__title">{country.heroTitle}</h1>
          <p className="country-hero__description">{country.shortDescription}</p>

          <div className="country-hero__actions">
            <Button
              to="/universities"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Explore Universities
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

export default CountryHero;

import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COUNTRIES_DATA } from '../../data/countries';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import './CountryJourneyCards.css';

function CountryJourneyCards() {
  return (
    <section className="sa-countries" aria-label="Where Do You Want to Study">
      <Container>
        <div className="sa-countries__header">
          <SectionHeading
            eyebrow="DESTINATIONS"
            title="Where Do You Want to Study?"
            description="Select a destination to explore overview details, typical intakes, programs, and universities."
            tone="dark"
          />
          <Button
            to="/countries"
            variant="outline-dark"
            size="md"
            icon={<ArrowRight size={16} />}
            className="sa-countries__all-btn"
          >
            Explore All Destinations
          </Button>
        </div>

        <div className="sa-countries__grid">
          {COUNTRIES_DATA.map((country) => (
            <Link
              key={country.id}
              to={`/countries/${country.slug}`}
              className="sa-country-card"
            >
              <div className="sa-country-card__media">
                <img
                  src={country.image}
                  alt={country.imageAlt}
                  className="sa-country-card__image"
                  loading="lazy"
                />
                <div className="sa-country-card__overlay" aria-hidden="true" />
              </div>

              <div className="sa-country-card__content">
                <span className="sa-country-card__region">{country.region}</span>
                <h3 className="sa-country-card__name">{country.name}</h3>
                <span className="sa-country-card__cta">
                  <span>View Guide</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default CountryJourneyCards;

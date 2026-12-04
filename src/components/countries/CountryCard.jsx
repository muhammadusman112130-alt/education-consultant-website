import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './CountryCard.css';

function CountryCard({ country }) {
  return (
    <article className="country-card">
      <Link
        to={`/countries/${country.slug}`}
        className="country-card__link"
        aria-label={`Explore Destination: ${country.name}`}
      >
        <div className="country-card__media">
          <img
            src={country.image}
            alt={country.imageAlt}
            className="country-card__image"
            loading="lazy"
          />
          <div className="country-card__overlay" aria-hidden="true" />

          <div className="country-card__badges">
            <span className="country-card__region">{country.region}</span>
            {country.popular && (
              <span className="country-card__popular">Popular</span>
            )}
          </div>
        </div>

        <div className="country-card__body">
          <h3 className="country-card__title">{country.name}</h3>
          <p className="country-card__description">{country.shortDescription}</p>
          <span className="country-card__cta">
            <span>Explore Destination</span>
            <ArrowRight size={16} className="country-card__cta-icon" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}

export default CountryCard;

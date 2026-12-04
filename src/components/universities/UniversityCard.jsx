import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import './UniversityCard.css';

function UniversityCard({ university }) {
  const detailPath = `/universities/${university.slug}`;
  const countryPath = `/countries/${university.countrySlug}`;

  return (
    <article className="uni-card">
      <Link
        to={detailPath}
        className="uni-card__media-link"
        aria-label={`View ${university.name}`}
      >
        <div className="uni-card__media">
          <img
            src={university.image}
            alt={university.imageAlt}
            className="uni-card__image"
            loading="lazy"
          />
          <div className="uni-card__overlay" aria-hidden="true" />

          {university.logo && (
            <span className="uni-card__logo" aria-label={`${university.name} emblem`}>
              {university.logo}
            </span>
          )}

          {university.popular && (
            <span className="uni-card__popular">Popular</span>
          )}
        </div>
      </Link>

      <div className="uni-card__body">
        <div className="uni-card__location">
          <MapPin size={14} className="uni-card__location-icon" aria-hidden="true" />
          <span>{university.city}, </span>
          <Link to={countryPath} className="uni-card__country-link">
            {university.country}
          </Link>
        </div>

        <h3 className="uni-card__title">
          <Link to={detailPath} className="uni-card__title-link">
            {university.name}
          </Link>
        </h3>

        <p className="uni-card__description">{university.shortDescription}</p>

        <Link to={detailPath} className="uni-card__cta">
          <span>View University</span>
          <ArrowRight size={16} className="uni-card__cta-icon" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default UniversityCard;

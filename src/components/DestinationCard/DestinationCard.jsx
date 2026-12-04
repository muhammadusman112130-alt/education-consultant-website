import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './DestinationCard.css';

function DestinationCard({ destination }) {
  return (
    <article className="destination-card">
      <Link
        to={`/countries/${destination.slug}`}
        className="destination-card__link"
        aria-label={`Explore Destination: ${destination.name}`}
      >
        <div className="destination-card__media">
          <img
            src={destination.image}
            alt={destination.imageAlt}
            className="destination-card__image"
            loading="lazy"
          />
          <div className="destination-card__overlay" aria-hidden="true" />
        </div>

        <div className="destination-card__content">
          <h3 className="destination-card__title">{destination.name}</h3>
          <p className="destination-card__description">{destination.description}</p>
          <span className="destination-card__cta">
            <span>Explore Destination</span>
            <ArrowRight size={16} className="destination-card__cta-icon" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}

export default DestinationCard;

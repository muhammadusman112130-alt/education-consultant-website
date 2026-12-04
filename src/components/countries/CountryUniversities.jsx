import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './CountryUniversities.css';

function CountryUniversities({ country }) {
  return (
    <section className="country-universities" aria-label={`Universities in ${country.name}`}>
      <Container>
        <div className="country-universities__header">
          <SectionHeading
            eyebrow="INSTITUTIONS"
            title={`Universities in ${country.name}`}
            description={`Demo university profiles linked to ${country.name}, ready for MongoDB institution records later.`}
            tone="dark"
          />
        </div>

        <div className="country-universities__grid">
          {country.universities.map((uni) => (
            <article key={uni.id} className="country-uni-card">
              <div className="country-uni-card__media">
                <img
                  src={uni.image}
                  alt={uni.imageAlt}
                  className="country-uni-card__image"
                  loading="lazy"
                />
                <span className="country-uni-card__monogram" aria-hidden="true">
                  {uni.monogram}
                </span>
              </div>

              <div className="country-uni-card__body">
                <p className="country-uni-card__city">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{uni.city}</span>
                </p>
                <h3 className="country-uni-card__title">{uni.name}</h3>
                <p className="country-uni-card__description">{uni.description}</p>

                <Link to="/universities" className="country-uni-card__cta">
                  <span>View University</span>
                  <ArrowRight size={16} className="country-uni-card__cta-icon" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default CountryUniversities;

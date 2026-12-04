import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { FEATURED_UNIVERSITIES } from '../../data/universities';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import './UniversitySection.css';

function UniversitySection() {
  return (
    <section className="university-section" aria-label="Featured Universities">
      <Container>
        <Reveal>
          <div className="university-section__header">
            <SectionHeading
              eyebrow="UNIVERSITIES"
              title="Explore leading universities."
              description="Discover institutions and programs across popular study destinations."
              tone="dark"
            />
            <Button
              to="/universities"
              variant="outline-dark"
              size="md"
              icon={<ArrowRight size={16} />}
              className="university-section__all-btn"
            >
              View All Universities
            </Button>
          </div>
        </Reveal>

        <div className="university-grid">
          {FEATURED_UNIVERSITIES.map((uni, index) => (
            <Reveal key={uni.id} delay={index * 65} className="university-card">
              <Link
                to={`/universities/${uni.slug}`}
                className="university-card__image-link"
                aria-label={`View ${uni.name}`}
              >
                <div className="university-card__image-wrap">
                  <img
                    src={uni.image}
                    alt={uni.imageAlt}
                    className="university-card__image"
                    loading="lazy"
                  />
                  <span className="university-card__monogram" aria-hidden="true">
                    {uni.monogram}
                  </span>
                </div>
              </Link>

              <div className="university-card__body">
                <p className="university-card__country">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{uni.country}</span>
                </p>
                <h3 className="university-card__title">{uni.name}</h3>
                <p className="university-card__description">{uni.description}</p>

                <Link to={`/universities/${uni.slug}`} className="university-card__cta">
                  <span>View University</span>
                  <ArrowRight size={16} className="university-card__cta-icon" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default UniversitySection;

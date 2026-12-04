import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './CountryScholarships.css';

function CountryScholarships({ country }) {
  return (
    <section className="country-scholarships" aria-label="Scholarship Opportunities">
      <Container>
        <div className="country-scholarships__header">
          <SectionHeading
            eyebrow="FUNDING & SUPPORT"
            title="Scholarship Opportunities"
            description={`Sample scholarship listings illustrating funding routes in ${country.name}. Availability and criteria are subject to official verification.`}
            tone="dark"
          />
        </div>

        <div className="country-scholarships__grid">
          {country.scholarshipInfo.map((scholarship) => (
            <article key={scholarship.id} className="country-scholarship-card">
              <div>
                <span className="country-scholarship-card__badge">Demo Listing</span>
                <h3 className="country-scholarship-card__title">{scholarship.name}</h3>
                <p className="country-scholarship-card__description">
                  {scholarship.description}
                </p>
                <p className="country-scholarship-card__eligibility">
                  <strong>Eligibility summary:</strong> {scholarship.eligibility}
                </p>
              </div>

              <Link to="/scholarships" className="country-scholarship-card__cta">
                <span>View Scholarship</span>
                <ArrowRight
                  size={16}
                  className="country-scholarship-card__cta-icon"
                  aria-hidden="true"
                />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default CountryScholarships;

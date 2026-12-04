import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './UniversityScholarships.css';

function UniversityScholarships({ university }) {
  return (
    <section className="uni-scholarships" aria-label="Scholarship Opportunities">
      <Container>
        <div className="uni-scholarships__header">
          <SectionHeading
            eyebrow="FINANCIAL SUPPORT"
            title="Scholarship Opportunities"
            description={`Demo scholarship listings related to ${university.name}. Current availability and official deadlines must be verified directly.`}
            tone="dark"
          />
        </div>

        <div className="uni-scholarships__grid">
          {university.scholarshipInfo.map((scholarship) => (
            <article key={scholarship.id} className="uni-scholarship-card">
              <div>
                <span className="uni-scholarship-card__badge">Demo Listing</span>
                <h3 className="uni-scholarship-card__title">{scholarship.name}</h3>
                <p className="uni-scholarship-card__description">
                  {scholarship.description}
                </p>
                <p className="uni-scholarship-card__eligibility">
                  <strong>Eligibility:</strong> {scholarship.eligibility}
                </p>
              </div>

              <Link to="/scholarships" className="uni-scholarship-card__cta">
                <span>Learn More</span>
                <ArrowRight
                  size={16}
                  className="uni-scholarship-card__cta-icon"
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

export default UniversityScholarships;

import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, GraduationCap } from 'lucide-react';
import { SCHOLARSHIPS } from '../../data/scholarships';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import './ScholarshipSection.css';

function ScholarshipSection() {
  return (
    <section className="scholarship-section" aria-label="Scholarships">
      <Container>
        <Reveal>
          <div className="scholarship-section__header">
            <SectionHeading
              eyebrow="SCHOLARSHIPS"
              title="Make your education more achievable."
              description="Explore scholarship opportunities and learn about eligibility, deadlines and requirements."
              tone="dark"
            />
            <Button
              to="/scholarships"
              variant="outline-dark"
              size="md"
              icon={<ArrowRight size={16} />}
              className="scholarship-section__all-btn"
            >
              Explore All Scholarships
            </Button>
          </div>
        </Reveal>

        <div className="scholarship-grid">
          {SCHOLARSHIPS.map((scholarship, index) => (
            <Reveal key={scholarship.id} delay={index * 70} className="scholarship-card">
              <div className="scholarship-card__top">
                <span className="scholarship-card__tag">Sample Listing</span>
                <p className="scholarship-card__institution">{scholarship.institution}</p>
                <h3 className="scholarship-card__title">{scholarship.name}</h3>
                <p className="scholarship-card__description">{scholarship.description}</p>
              </div>

              <dl className="scholarship-card__details">
                <div className="scholarship-card__detail-row">
                  <dt className="scholarship-card__detail-label">
                    <GraduationCap size={15} aria-hidden="true" />
                    <span>Eligibility</span>
                  </dt>
                  <dd className="scholarship-card__detail-value">{scholarship.eligibility}</dd>
                </div>
                <div className="scholarship-card__detail-row">
                  <dt className="scholarship-card__detail-label">
                    <Calendar size={15} aria-hidden="true" />
                    <span>Deadline</span>
                  </dt>
                  <dd className="scholarship-card__detail-value">{scholarship.deadline}</dd>
                </div>
              </dl>

              <Link to={`/scholarships/${scholarship.slug}`} className="scholarship-card__cta">
                <span>View Scholarship</span>
                <ArrowRight size={16} className="scholarship-card__cta-icon" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ScholarshipSection;

import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Calendar, Globe2, Wallet } from 'lucide-react';
import './ScholarshipCard.css';

function ScholarshipCard({ scholarship }) {
  const detailPath = `/scholarships/${scholarship.slug}`;

  return (
    <article className="sch-card">
      <div className="sch-card__top">
        <div className="sch-card__badges">
          <span className="sch-card__level">{scholarship.degreeLevel}</span>
          <span className="sch-card__type">{scholarship.scholarshipType}</span>
        </div>

        <p className="sch-card__field">{scholarship.field}</p>

        <h3 className="sch-card__title">
          <Link to={detailPath} className="sch-card__title-link">
            {scholarship.name}
          </Link>
        </h3>

        <div className="sch-card__meta">
          <p className="sch-card__meta-row">
            <Building2 size={15} className="sch-card__icon" aria-hidden="true" />
            {scholarship.universitySlug ? (
              <Link
                to={`/universities/${scholarship.universitySlug}`}
                className="sch-card__link"
              >
                {scholarship.university}
              </Link>
            ) : (
              <span>{scholarship.university}</span>
            )}
          </p>

          <p className="sch-card__meta-row">
            <Globe2 size={15} className="sch-card__icon" aria-hidden="true" />
            {scholarship.countrySlug ? (
              <Link
                to={`/countries/${scholarship.countrySlug}`}
                className="sch-card__link"
              >
                {scholarship.country}
              </Link>
            ) : (
              <span>{scholarship.country}</span>
            )}
          </p>
        </div>

        <div className="sch-card__summary">
          <p className="sch-card__coverage">
            <Wallet size={15} className="sch-card__icon" aria-hidden="true" />
            <span>{scholarship.coverage}</span>
          </p>
          <p className="sch-card__deadline">
            <Calendar size={15} className="sch-card__icon" aria-hidden="true" />
            <span>{scholarship.deadline || 'Check Official Deadline'}</span>
          </p>
        </div>
      </div>

      <div className="sch-card__footer">
        <Link to={detailPath} className="sch-card__cta">
          <span>View Scholarship</span>
          <ArrowRight size={16} className="sch-card__cta-icon" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default ScholarshipCard;

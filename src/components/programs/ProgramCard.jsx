import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Clock, MapPin } from 'lucide-react';
import './ProgramCard.css';

function ProgramCard({ program }) {
  const detailPath = `/programs/${program.slug}`;
  const universityPath = `/universities/${program.universitySlug}`;
  const countryPath = `/countries/${program.countrySlug}`;

  return (
    <article className="prog-card">
      <div className="prog-card__top">
        <div className="prog-card__badges">
          <span className="prog-card__level">{program.degreeLevel}</span>
          <span className="prog-card__mode">{program.studyMode}</span>
        </div>

        <p className="prog-card__field">{program.field}</p>

        <h3 className="prog-card__title">
          <Link to={detailPath} className="prog-card__title-link">
            {program.name}
          </Link>
        </h3>

        <div className="prog-card__meta">
          <p className="prog-card__university">
            <Building2 size={15} className="prog-card__icon" aria-hidden="true" />
            <Link to={universityPath} className="prog-card__uni-link">
              {program.university}
            </Link>
          </p>

          <p className="prog-card__location">
            <MapPin size={15} className="prog-card__icon" aria-hidden="true" />
            <span>{program.city}, </span>
            <Link to={countryPath} className="prog-card__country-link">
              {program.country}
            </Link>
          </p>
        </div>
      </div>

      <div className="prog-card__footer">
        <span className="prog-card__duration">
          <Clock size={14} aria-hidden="true" />
          <span>{program.duration}</span>
        </span>

        <Link to={detailPath} className="prog-card__cta">
          <span>View Program</span>
          <ArrowRight size={16} className="prog-card__cta-icon" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default ProgramCard;

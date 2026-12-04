import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Globe2 } from 'lucide-react';
import './SuccessStoryCard.css';

function SuccessStoryCard({ story }) {
  const detailPath = `/success-stories/${story.slug}`;

  return (
    <article className="story-card">
      <Link
        to={detailPath}
        className="story-card__media-link"
        aria-label={`Read story: ${story.name}`}
      >
        <div className="story-card__media">
          <img
            src={story.image}
            alt={story.imageAlt}
            className="story-card__image"
            loading="lazy"
          />
          <span className="story-card__sample-tag">Sample Story</span>
          <span className="story-card__level-tag">{story.degreeLevel}</span>
        </div>
      </Link>

      <div className="story-card__body">
        <h3 className="story-card__title">
          <Link to={detailPath} className="story-card__title-link">
            {story.name}
          </Link>
        </h3>

        <p className="story-card__program">{story.program}</p>

        <div className="story-card__meta">
          <p className="story-card__meta-row">
            <Globe2 size={14} className="story-card__icon" aria-hidden="true" />
            {story.countrySlug ? (
              <Link to={`/countries/${story.countrySlug}`} className="story-card__link">
                {story.country}
              </Link>
            ) : (
              <span>{story.country}</span>
            )}
          </p>

          <p className="story-card__meta-row">
            <Building2 size={14} className="story-card__icon" aria-hidden="true" />
            {story.universitySlug ? (
              <Link
                to={`/universities/${story.universitySlug}`}
                className="story-card__link"
              >
                {story.university}
              </Link>
            ) : (
              <span>{story.university}</span>
            )}
          </p>
        </div>

        <p className="story-card__short">{story.shortStory}</p>

        <blockquote className="story-card__quote">“{story.quote}”</blockquote>

        <Link to={detailPath} className="story-card__cta">
          <span>Read Story</span>
          <ArrowRight size={16} className="story-card__cta-icon" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default SuccessStoryCard;

import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Globe2, Quote } from 'lucide-react';
import Button from '../Button/Button';
import './FeaturedSuccessStory.css';

function FeaturedSuccessStory({ story }) {
  if (!story) return null;

  const detailPath = `/success-stories/${story.slug}`;

  return (
    <article className="featured-story" aria-label="Featured Sample Success Story">
      <Link to={detailPath} className="featured-story__media-link">
        <div className="featured-story__media">
          <img
            src={story.image}
            alt={story.imageAlt}
            className="featured-story__image"
          />
          <span className="featured-story__sample-badge">Sample Story</span>
        </div>
      </Link>

      <div className="featured-story__body">
        <div className="featured-story__tags">
          <span className="featured-story__tag">{story.degreeLevel}</span>
          <span className="featured-story__field">{story.field}</span>
        </div>

        <h2 className="featured-story__title">
          <Link to={detailPath} className="featured-story__title-link">
            {story.name}
          </Link>
        </h2>

        <div className="featured-story__links">
          <span className="featured-story__meta-item">
            <Globe2 size={15} className="featured-story__icon" aria-hidden="true" />
            {story.countrySlug ? (
              <Link to={`/countries/${story.countrySlug}`} className="featured-story__meta-link">
                {story.country}
              </Link>
            ) : (
              <span>{story.country}</span>
            )}
          </span>

          <span className="featured-story__meta-item">
            <Building2 size={15} className="featured-story__icon" aria-hidden="true" />
            {story.universitySlug ? (
              <Link
                to={`/universities/${story.universitySlug}`}
                className="featured-story__meta-link"
              >
                {story.university}
              </Link>
            ) : (
              <span>{story.university}</span>
            )}
          </span>
        </div>

        <p className="featured-story__short">{story.shortStory}</p>

        <blockquote className="featured-story__quote">
          <Quote size={18} className="featured-story__quote-icon" aria-hidden="true" />
          <span>“{story.quote}”</span>
        </blockquote>

        <div className="featured-story__action">
          <Button
            to={detailPath}
            variant="primary"
            size="md"
            icon={<ArrowRight size={16} />}
          >
            Read Story
          </Button>
        </div>
      </div>
    </article>
  );
}

export default FeaturedSuccessStory;

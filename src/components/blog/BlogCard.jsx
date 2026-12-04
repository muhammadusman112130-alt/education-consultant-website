import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import './BlogCard.css';

function BlogCard({ blog }) {
  const detailPath = `/blog/${blog.slug}`;

  return (
    <article className="guide-card">
      <Link
        to={detailPath}
        className="guide-card__media-link"
        aria-label={`Read article: ${blog.title}`}
      >
        <div className="guide-card__media">
          <img
            src={blog.image}
            alt={blog.imageAlt}
            className="guide-card__image"
            loading="lazy"
          />
        </div>
      </Link>

      <div className="guide-card__body">
        <p className="guide-card__category">{blog.category}</p>

        <h3 className="guide-card__title">
          <Link to={detailPath} className="guide-card__title-link">
            {blog.title}
          </Link>
        </h3>

        <p className="guide-card__excerpt">{blog.excerpt}</p>

        <div className="guide-card__meta">
          <span className="guide-card__meta-item">
            <Calendar size={14} aria-hidden="true" />
            <span>{blog.publishedDate}</span>
          </span>
          <span className="guide-card__meta-item">
            <Clock size={14} aria-hidden="true" />
            <span>{blog.readTime}</span>
          </span>
        </div>

        <Link to={detailPath} className="guide-card__cta">
          <span>Read Article</span>
          <ArrowRight size={16} className="guide-card__cta-icon" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;

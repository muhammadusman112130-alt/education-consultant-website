import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import Button from '../Button/Button';
import './FeaturedBlog.css';

function FeaturedBlog({ blog }) {
  if (!blog) return null;

  const detailPath = `/blog/${blog.slug}`;

  return (
    <article className="featured-blog" aria-label="Featured Article">
      <Link to={detailPath} className="featured-blog__media-link">
        <div className="featured-blog__media">
          <img
            src={blog.image}
            alt={blog.imageAlt}
            className="featured-blog__image"
          />
        </div>
      </Link>

      <div className="featured-blog__body">
        <div className="featured-blog__badges">
          <span className="featured-blog__badge">Featured Guide</span>
          <span className="featured-blog__category">{blog.category}</span>
        </div>

        <h2 className="featured-blog__title">
          <Link to={detailPath} className="featured-blog__title-link">
            {blog.title}
          </Link>
        </h2>

        <p className="featured-blog__excerpt">{blog.excerpt}</p>

        <div className="featured-blog__meta">
          <span className="featured-blog__meta-item">
            <Calendar size={15} aria-hidden="true" />
            <span>{blog.publishedDate}</span>
          </span>
          <span className="featured-blog__meta-item">
            <Clock size={15} aria-hidden="true" />
            <span>{blog.readTime}</span>
          </span>
        </div>

        <div className="featured-blog__action">
          <Button
            to={detailPath}
            variant="primary"
            size="md"
            icon={<ArrowRight size={16} />}
          >
            Read Article
          </Button>
        </div>
      </div>
    </article>
  );
}

export default FeaturedBlog;

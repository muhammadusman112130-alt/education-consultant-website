import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../../data/blogs';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import './BlogSection.css';

function BlogSection() {
  return (
    <section className="blog-section" aria-label="Study Guide">
      <Container>
        <Reveal>
          <div className="blog-section__header">
            <SectionHeading
              eyebrow="STUDY GUIDE"
              title="Useful information for your next step."
              tone="dark"
            />
            <Button
              to="/blog"
              variant="outline-dark"
              size="md"
              icon={<ArrowRight size={16} />}
              className="blog-section__all-btn"
            >
              View All Articles
            </Button>
          </div>
        </Reveal>

        <div className="blog-grid">
          {BLOG_ARTICLES.map((article, index) => (
            <Reveal key={article.id} delay={index * 70} className="blog-card">
              <Link
                to={`/blog/${article.slug}`}
                className="blog-card__image-link"
                aria-label={`Read article: ${article.title}`}
              >
                <div className="blog-card__image-wrap">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    className="blog-card__image"
                    loading="lazy"
                  />
                </div>
              </Link>

              <div className="blog-card__body">
                <p className="blog-card__category">{article.category}</p>
                <h3 className="blog-card__title">{article.title}</h3>
                <p className="blog-card__excerpt">{article.excerpt}</p>

                <Link to={`/blog/${article.slug}`} className="blog-card__cta">
                  <span>Read Article</span>
                  <ArrowRight size={16} className="blog-card__cta-icon" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default BlogSection;

import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  Tag,
  User,
} from 'lucide-react';
import { getBlogBySlug } from '../data/blogs';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Container from '../components/Container/Container';
import Button from '../components/Button/Button';
import RelatedBlogs from '../components/blog/RelatedBlogs';
import BlogCTA from '../components/blog/BlogCTA';
import './BlogDetails.css';

function BlogDetails() {
  const { blogSlug } = useParams();
  const blog = getBlogBySlug(blogSlug);

  useDocumentTitle(
    blog
      ? `${blog.title} | Study Guide`
      : 'Article Not Found | Study Guide'
  );

  if (!blog) {
    return (
      <div className="blog-not-found">
        <section className="blog-not-found__hero">
          <Container>
            <p className="blog-not-found__eyebrow">ARTICLE NOT FOUND</p>
            <h1 className="blog-not-found__title">
              We could not find that study guide article.
            </h1>
            <p className="blog-not-found__text">
              Explore our Study Guide library to browse articles by category or
              search by topic.
            </p>
            <div className="blog-not-found__actions">
              <Button
                to="/blog"
                variant="primary"
                size="lg"
                icon={<ArrowLeft size={18} />}
              >
                Back to Study Guide
              </Button>
            </div>
          </Container>
        </section>
      </div>
    );
  }

  return (
    <div className="blog-details-page">
      <article className="article-view">
        <header className="article-header">
          <Container>
            <nav className="article-breadcrumb" aria-label="Breadcrumb">
              <ol className="article-breadcrumb__list">
                <li>
                  <Link to="/" className="article-breadcrumb__link">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="article-breadcrumb__sep">
                  <ChevronRight size={14} />
                </li>
                <li>
                  <Link to="/blog" className="article-breadcrumb__link">
                    Study Guide
                  </Link>
                </li>
                <li aria-hidden="true" className="article-breadcrumb__sep">
                  <ChevronRight size={14} />
                </li>
                <li className="article-breadcrumb__current" aria-current="page">
                  {blog.title}
                </li>
              </ol>
            </nav>

            <div className="article-header__inner">
              <p className="article-header__category">{blog.category}</p>
              <h1 className="article-header__title">{blog.title}</h1>
              <p className="article-header__excerpt">{blog.excerpt}</p>

              <div className="article-header__meta">
                <span className="article-header__meta-item">
                  <User size={15} aria-hidden="true" />
                  <span>{blog.author}</span>
                </span>
                <span className="article-header__meta-item">
                  <Calendar size={15} aria-hidden="true" />
                  <span>{blog.publishedDate}</span>
                </span>
                <span className="article-header__meta-item">
                  <Clock size={15} aria-hidden="true" />
                  <span>{blog.readTime}</span>
                </span>
              </div>
            </div>
          </Container>
        </header>

        <div className="article-body-wrap">
          <Container>
            <div className="article-featured-image-wrap">
              <img
                src={blog.image}
                alt={blog.imageAlt}
                className="article-featured-image"
              />
            </div>

            <div className="article-content">
              {blog.requiresVerificationNotice && (
                <div className="article-notice" role="note">
                  <AlertCircle size={18} className="article-notice__icon" aria-hidden="true" />
                  <p>
                    Information can change. Always verify current requirements and
                    deadlines with the relevant university, government authority, or
                    official organization.
                  </p>
                </div>
              )}

              {blog.content.map((block, index) => {
                if (block.type === 'heading') {
                  return (
                    <h2 key={index} className="article-content__h2">
                      {block.text}
                    </h2>
                  );
                }

                if (block.type === 'list') {
                  return (
                    <ul key={index} className="article-content__list">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === 'links') {
                  return (
                    <div key={index} className="article-content__links-box">
                      <h3 className="article-content__links-heading">
                        {block.heading}
                      </h3>
                      <div className="article-content__links-list">
                        {block.items.map((linkItem) => (
                          <Link
                            key={linkItem.label}
                            to={linkItem.to}
                            className="article-content__link"
                          >
                            <span>{linkItem.label}</span>
                            <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                }

                return (
                  <p key={index} className="article-content__p">
                    {block.text}
                  </p>
                );
              })}

              {blog.tags && blog.tags.length > 0 && (
                <div className="article-tags" aria-label="Article tags">
                  <span className="article-tags__label">
                    <Tag size={15} aria-hidden="true" />
                    <span>Topics:</span>
                  </span>
                  <ul className="article-tags__list">
                    {blog.tags.map((tag) => (
                      <li key={tag} className="article-tags__item">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Container>
        </div>
      </article>

      <RelatedBlogs currentBlog={blog} />
      <BlogCTA />
    </div>
  );
}

export default BlogDetails;

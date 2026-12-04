import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ChevronRight,
  Globe2,
  GraduationCap,
  Quote,
} from 'lucide-react';
import { getRelatedStories, getStoryBySlug } from '../data/successStories';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Container from '../components/Container/Container';
import Button from '../components/Button/Button';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import SuccessStoryCard from '../components/successStories/SuccessStoryCard';
import SuccessStoryCTA from '../components/successStories/SuccessStoryCTA';
import './SuccessStoryDetails.css';

function SuccessStoryDetails() {
  const { storySlug } = useParams();
  const story = getStoryBySlug(storySlug);

  useDocumentTitle(
    story
      ? `${story.name} | Success Stories`
      : 'Story Not Found | Success Stories'
  );

  if (!story) {
    return (
      <div className="story-not-found">
        <section className="story-not-found__hero">
          <Container>
            <p className="story-not-found__eyebrow">STORY NOT FOUND</p>
            <h1 className="story-not-found__title">
              We could not find that student story.
            </h1>
            <p className="story-not-found__text">
              Explore our Success Stories page to filter sample journeys by
              destination, study level, and field.
            </p>
            <div className="story-not-found__actions">
              <Button
                to="/success-stories"
                variant="primary"
                size="lg"
                icon={<ArrowLeft size={18} />}
              >
                Back to Success Stories
              </Button>
            </div>
          </Container>
        </section>
      </div>
    );
  }

  const relatedStories = getRelatedStories(story, 3);

  const storySections = [
    { title: 'The Goal', content: story.fullStory.goal },
    { title: 'Finding the Right Direction', content: story.fullStory.direction },
    { title: 'Making the Decision', content: story.fullStory.decision },
    { title: 'Moving Forward', content: story.fullStory.movingForward },
    { title: 'The Experience', content: story.fullStory.experience },
    { title: 'Advice for Other Students', content: story.fullStory.advice },
  ];

  return (
    <div className="story-details-page">
      <article className="story-detail">
        <header className="story-detail__header">
          <Container>
            <nav className="story-detail__breadcrumb" aria-label="Breadcrumb">
              <ol className="story-detail__breadcrumb-list">
                <li>
                  <Link to="/" className="story-detail__breadcrumb-link">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="story-detail__breadcrumb-sep">
                  <ChevronRight size={14} />
                </li>
                <li>
                  <Link to="/success-stories" className="story-detail__breadcrumb-link">
                    Success Stories
                  </Link>
                </li>
                <li aria-hidden="true" className="story-detail__breadcrumb-sep">
                  <ChevronRight size={14} />
                </li>
                <li className="story-detail__breadcrumb-current" aria-current="page">
                  {story.name}
                </li>
              </ol>
            </nav>

            <div className="story-detail__header-inner">
              <div className="story-detail__badges">
                <span className="story-detail__sample-badge">Sample Story</span>
                <span className="story-detail__level-badge">{story.degreeLevel}</span>
                <span className="story-detail__year-badge">{story.year}</span>
              </div>

              <h1 className="story-detail__title">{story.name}</h1>
              <p className="story-detail__program">{story.program}</p>

              <div className="story-detail__meta">
                <span className="story-detail__meta-item">
                  <Globe2 size={16} className="story-detail__icon" aria-hidden="true" />
                  {story.countrySlug ? (
                    <Link
                      to={`/countries/${story.countrySlug}`}
                      className="story-detail__meta-link"
                    >
                      {story.country}
                    </Link>
                  ) : (
                    <span>{story.country}</span>
                  )}
                </span>

                <span className="story-detail__meta-item">
                  <Building2 size={16} className="story-detail__icon" aria-hidden="true" />
                  {story.universitySlug ? (
                    <Link
                      to={`/universities/${story.universitySlug}`}
                      className="story-detail__meta-link"
                    >
                      {story.university}
                    </Link>
                  ) : (
                    <span>{story.university}</span>
                  )}
                </span>

                <span className="story-detail__meta-item">
                  <GraduationCap
                    size={16}
                    className="story-detail__icon"
                    aria-hidden="true"
                  />
                  <span>{story.field}</span>
                </span>
              </div>
            </div>
          </Container>
        </header>

        <div className="story-detail__body">
          <Container>
            <div className="story-detail__image-wrap">
              <img
                src={story.image}
                alt={story.imageAlt}
                className="story-detail__image"
              />
            </div>

            <div className="story-detail__content">
              <blockquote className="story-detail__quote">
                <Quote size={22} className="story-detail__quote-icon" aria-hidden="true" />
                <p>“{story.quote}”</p>
              </blockquote>

              <div className="story-detail__sections">
                {storySections.map((sec) => (
                  <section key={sec.title} className="story-detail__section">
                    <h2 className="story-detail__h2">{sec.title}</h2>
                    <p className="story-detail__p">{sec.content}</p>
                  </section>
                ))}
              </div>

              <div className="story-detail__related-info">
                <h2 className="story-detail__related-heading">Related Information</h2>
                <div className="story-detail__related-links">
                  {story.countrySlug && (
                    <Link
                      to={`/countries/${story.countrySlug}`}
                      className="story-detail__related-link"
                    >
                      <span>Explore Studying in {story.country}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                  {story.universitySlug && (
                    <Link
                      to={`/universities/${story.universitySlug}`}
                      className="story-detail__related-link"
                    >
                      <span>View {story.university}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                  <Link to="/programs" className="story-detail__related-link">
                    <span>Explore {story.field} Programs</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </article>

      <section className="story-more" aria-label="More Sample Stories">
        <Container>
          <div className="story-more__header">
            <SectionHeading
              eyebrow="CONTINUE EXPLORING"
              title="More Sample Journeys"
              tone="dark"
            />
          </div>

          <div className="story-more__grid">
            {relatedStories.map((item) => (
              <SuccessStoryCard key={item.id} story={item} />
            ))}
          </div>
        </Container>
      </section>

      <SuccessStoryCTA />
    </div>
  );
}

export default SuccessStoryDetails;

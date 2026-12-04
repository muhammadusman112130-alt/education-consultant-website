import { ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/testimonials';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import './Testimonials.css';

function Testimonials() {
  return (
    <section id="student-stories" className="testimonials-section" aria-label="Student Stories">
      <Container>
        <Reveal>
          <div className="testimonials-section__header">
            <SectionHeading
              eyebrow="STUDENT STORIES"
              title="Real journeys. New beginnings."
              description="Illustrative demo student perspectives showcasing how guided planning shapes academic transitions abroad."
              tone="dark"
            />
            <Button
              to="/success-stories"
              variant="outline-dark"
              size="md"
              icon={<ArrowRight size={16} />}
              className="testimonials-section__all-btn"
            >
              View Success Stories
            </Button>
          </div>
        </Reveal>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((story, index) => (
            <Reveal key={story.id} delay={index * 70} className="testimonial-card">
              <div className="testimonial-card__top">
                <div className="testimonial-card__quote-mark" aria-hidden="true">
                  <Quote size={22} strokeWidth={1.6} />
                </div>
                <span className="testimonial-card__badge">Demo Testimonial</span>
              </div>

              <blockquote className="testimonial-card__quote">
                “{story.quote}”
              </blockquote>

              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar" aria-hidden="true">
                  {story.initials}
                </div>
                <div>
                  <p className="testimonial-card__name">{story.name}</p>
                  <p className="testimonial-card__meta">
                    {story.program} · <span className="testimonial-card__country">{story.destination}</span>
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Testimonials;

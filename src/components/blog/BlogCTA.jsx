import { ArrowRight } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import './BlogCTA.css';

function BlogCTA() {
  return (
    <section className="blog-cta" aria-label="Study Abroad Guidance">
      <Container>
        <Reveal className="blog-cta__inner">
          <div className="blog-cta__content">
            <p className="blog-cta__eyebrow">CONTINUE YOUR PLANNING</p>
            <h2 className="blog-cta__title">Want More Study Abroad Guidance?</h2>
            <p className="blog-cta__description">
              Explore our latest guides or speak with our team about your study plans.
            </p>
          </div>

          <div className="blog-cta__actions">
            <Button
              to="/countries"
              variant="outline-light"
              size="lg"
            >
              Explore Study Destinations
            </Button>
            <Button
              to="/consultation"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Get Free Consultation
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default BlogCTA;

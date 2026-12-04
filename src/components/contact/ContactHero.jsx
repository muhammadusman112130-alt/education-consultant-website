import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import './ContactHero.css';

function ContactHero() {
  return (
    <section className="contact-hero" aria-label="Contact Us Header">
      <Container>
        <nav className="contact-hero__breadcrumb" aria-label="Breadcrumb">
          <ol className="contact-hero__breadcrumb-list">
            <li>
              <Link to="/" className="contact-hero__breadcrumb-link">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="contact-hero__breadcrumb-sep">
              <ChevronRight size={14} />
            </li>
            <li className="contact-hero__breadcrumb-current" aria-current="page">
              Contact
            </li>
          </ol>
        </nav>

        <div className="contact-hero__content">
          <p className="contact-hero__eyebrow">GET IN TOUCH</p>
          <h1 className="contact-hero__title">
            Have a Question?{' '}
            <span className="contact-hero__accent">Let&apos;s Talk.</span>
          </h1>
          <p className="contact-hero__lead">
            Whether you are exploring study destinations, universities, programs,
            or scholarships, our team is here to help you understand your next step.
          </p>

          <div className="contact-hero__actions">
            <Button
              to="/consultation"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Get Free Consultation
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ContactHero;

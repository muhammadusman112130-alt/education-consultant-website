import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import heroImg from '../../assets/hero-campus.jpg';
import Container from '../Container/Container';
import Button from '../Button/Button';
import './AboutHero.css';

function AboutHero() {
  return (
    <section className="about-hero" aria-label="About Us Hero">
      <div className="about-hero__media" aria-hidden="true">
        <img
          src={heroImg}
          alt="International university campus courtyard representing global higher education"
          className="about-hero__image"
        />
        <div className="about-hero__overlay" />
      </div>

      <Container className="about-hero__container">
        <nav className="about-hero__breadcrumb" aria-label="Breadcrumb">
          <ol className="about-hero__breadcrumb-list">
            <li>
              <Link to="/" className="about-hero__breadcrumb-link">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="about-hero__breadcrumb-sep">
              <ChevronRight size={14} />
            </li>
            <li className="about-hero__breadcrumb-current" aria-current="page">
              About
            </li>
          </ol>
        </nav>

        <div className="about-hero__content">
          <p className="about-hero__eyebrow">ABOUT US</p>
          <h1 className="about-hero__title">
            Guidance That Starts With Your{' '}
            <span className="about-hero__accent">Goals.</span>
          </h1>
          <p className="about-hero__lead">
            We help students explore study abroad opportunities, understand their
            options, and take the next step with greater clarity and confidence.
          </p>

          <div className="about-hero__actions">
            <Button
              to="/consultation"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Get Free Consultation
            </Button>
            <Button to="/countries" variant="outline-light" size="lg">
              Explore Destinations
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default AboutHero;

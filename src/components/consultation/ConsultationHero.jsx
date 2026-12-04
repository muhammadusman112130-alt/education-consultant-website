import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Container from '../Container/Container';
import './ConsultationHero.css';

function ConsultationHero() {
  return (
    <section className="cons-hero" aria-label="Free Consultation Header">
      <Container>
        <nav className="cons-hero__breadcrumb" aria-label="Breadcrumb">
          <ol className="cons-hero__breadcrumb-list">
            <li>
              <Link to="/" className="cons-hero__breadcrumb-link">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="cons-hero__breadcrumb-sep">
              <ChevronRight size={14} />
            </li>
            <li className="cons-hero__breadcrumb-current" aria-current="page">
              Free Consultation
            </li>
          </ol>
        </nav>

        <div className="cons-hero__content">
          <p className="cons-hero__eyebrow">FREE CONSULTATION</p>
          <h1 className="cons-hero__title">
            Let&apos;s Plan Your Study Abroad{' '}
            <span className="cons-hero__accent">Journey.</span>
          </h1>
          <p className="cons-hero__lead">
            Tell us about your academic background, study goals, preferred
            destination, and what you need help with. Our team can review your
            information and guide you on the next steps.
          </p>
          <p className="cons-hero__note">No student account is required.</p>
        </div>
      </Container>
    </section>
  );
}

export default ConsultationHero;

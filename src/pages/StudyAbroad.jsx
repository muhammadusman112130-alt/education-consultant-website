import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import heroImg from '../assets/hero-campus.jpg';
import Container from '../components/Container/Container';
import Button from '../components/Button/Button';
import ProcessTimeline from '../components/studyAbroad/ProcessTimeline';
import JourneyAccordion from '../components/studyAbroad/JourneyAccordion';
import CountryJourneyCards from '../components/studyAbroad/CountryJourneyCards';
import UniversityProgramSection from '../components/studyAbroad/UniversityProgramSection';
import ScholarshipCTA from '../components/studyAbroad/ScholarshipCTA';
import ApplicationChecklist from '../components/studyAbroad/ApplicationChecklist';
import IntakeInfo from '../components/studyAbroad/IntakeInfo';
import StudyAbroadFAQ from '../components/studyAbroad/StudyAbroadFAQ';
import ConsultationCTA from '../components/home/ConsultationCTA';
import './StudyAbroad.css';

function StudyAbroad() {
  return (
    <div className="study-abroad-page">
      <section className="sa-hero" aria-label="Study Abroad Process Header">
        <div className="sa-hero__media" aria-hidden="true">
          <img
            src={heroImg}
            alt="Historic international university campus courtyard and academic hall"
            className="sa-hero__image"
          />
          <div className="sa-hero__overlay" />
        </div>

        <Container className="sa-hero__container">
          <nav className="sa-hero__breadcrumb" aria-label="Breadcrumb">
            <ol className="sa-hero__breadcrumb-list">
              <li>
                <Link to="/" className="sa-hero__breadcrumb-link">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="sa-hero__breadcrumb-sep">
                <ChevronRight size={14} />
              </li>
              <li className="sa-hero__breadcrumb-current" aria-current="page">
                Study Abroad
              </li>
            </ol>
          </nav>

          <div className="sa-hero__content">
            <p className="sa-hero__eyebrow">YOUR JOURNEY STARTS HERE</p>
            <h1 className="sa-hero__title">
              From Your First Search to Your First Day{' '}
              <span className="sa-hero__accent">Abroad.</span>
            </h1>
            <p className="sa-hero__lead">
              Understand the study abroad process, prepare your application, and move
              forward with the right guidance at every stage.
            </p>

            <div className="sa-hero__actions">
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

      <ProcessTimeline />
      <JourneyAccordion />
      <CountryJourneyCards />
      <UniversityProgramSection />
      <ScholarshipCTA />
      <ApplicationChecklist />
      <IntakeInfo />
      <StudyAbroadFAQ />
      <ConsultationCTA
        eyebrow="NEED PERSONAL GUIDANCE?"
        title="Not Sure Where to Start?"
        description="Tell us about your academic background and study goals. Our team can help you understand your next steps."
      />
    </div>
  );
}

export default StudyAbroad;

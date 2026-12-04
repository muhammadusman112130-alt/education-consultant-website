import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import heroCampusImage from '../../assets/hero-campus.jpg';
import Container from '../../components/Container/Container';
import Button from '../../components/Button/Button';
import DestinationSection from '../../components/home/DestinationSection';
import WhyChooseUs from '../../components/home/WhyChooseUs';
import StudyPath from '../../components/home/StudyPath';
import ProcessSection from '../../components/home/ProcessSection';
import UniversitySection from '../../components/home/UniversitySection';
import ScholarshipSection from '../../components/home/ScholarshipSection';
import Testimonials from '../../components/home/Testimonials';
import BlogSection from '../../components/home/BlogSection';
import HomeFAQPreview from '../../components/home/HomeFAQPreview';
import ConsultationCTA from '../../components/home/ConsultationCTA';
import './Home.css';

const ANIMATED_HEADLINE = 'Build Your Future.';

function Home() {
  const heroRef = useRef(null);
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setTypedText(ANIMATED_HEADLINE);
      setIsTyping(false);
      return undefined;
    }

    let timeoutId;
    let cancelled = false;
    let hasLeftHero = true;

    const startTyping = () => {
      clearTimeout(timeoutId);
      let charIndex = 1;
      setIsTyping(true);
      setTypedText('');

      const step = () => {
        if (cancelled) return;
        if (charIndex <= ANIMATED_HEADLINE.length) {
          setTypedText(ANIMATED_HEADLINE.slice(0, charIndex));
          charIndex += 1;
          timeoutId = setTimeout(step, 65);
        } else {
          setIsTyping(false);
        }
      };

      step();
    };

    const heroEl = heroRef.current;
    if (!heroEl || typeof IntersectionObserver === 'undefined') {
      startTyping();
      return () => {
        cancelled = true;
        clearTimeout(timeoutId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          if (hasLeftHero) {
            hasLeftHero = false;
            startTyping();
          }
        } else {
          hasLeftHero = true;
          clearTimeout(timeoutId);
          setIsTyping(false);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(heroEl);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);

  const prefixText = typedText.slice(0, Math.min(typedText.length, 11));
  const accentText = typedText.length > 11 ? typedText.slice(11) : '';

  const handleScrollToDestinations = () => {
    const section = document.getElementById('destinations');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section ref={heroRef} className="hero" aria-label="Introduction">
        <div className="hero__media" aria-hidden="true">
          <img
            src={heroCampusImage}
            alt="International university campus architecture overlooking sunlit courtyards"
            className="hero__image"
          />
          <div className="hero__overlay" />
        </div>

        <Container className="hero__container">
          <div className="hero__content">
            <p className="hero__eyebrow">YOUR GLOBAL EDUCATION JOURNEY</p>

            <h1 className="hero__headline">
              Study Abroad.
              <br />
              <span className="hero__type-wrap">
                <span className="hero__type-sizer" aria-hidden="true">
                  Build Your <span className="hero__accent">Future.</span>
                </span>
                <span className="hero__type-live" aria-hidden="true">
                  {prefixText}
                  {accentText && <span className="hero__accent">{accentText}</span>}
                  {isTyping && <span className="hero__cursor" />}
                </span>
                <span className="sr-only">Build Your Future.</span>
              </span>
            </h1>

            <p className="hero__description">
              Explore universities, programs and study opportunities around the
              world with guidance you can trust.
            </p>

            <div className="hero__actions">
              <Button
                to="/countries"
                variant="primary"
                size="lg"
                icon={<ArrowRight size={18} />}
              >
                Explore Study Destinations
              </Button>
              <Button
                to="/consultation"
                variant="outline-light"
                size="lg"
              >
                Get Free Consultation
              </Button>
            </div>
          </div>
        </Container>

        <div className="hero__scroll-wrap">
          <Container>
            <button
              type="button"
              className="hero__scroll-btn"
              onClick={handleScrollToDestinations}
              aria-label="Scroll to Study Destinations"
            >
              <span>Scroll to explore</span>
              <ArrowDown size={16} className="hero__scroll-icon" aria-hidden="true" />
            </button>
          </Container>
        </div>
      </section>

      <DestinationSection />
      <WhyChooseUs />
      <StudyPath />
      <ProcessSection />
      <UniversitySection />
      <ScholarshipSection />
      <Testimonials />
      <BlogSection />
      <HomeFAQPreview />
      <ConsultationCTA />
    </>
  );
}

export default Home;

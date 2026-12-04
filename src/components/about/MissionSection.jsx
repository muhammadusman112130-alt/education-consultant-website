import { Check } from 'lucide-react';
import studyGuideImg from '../../assets/blog-guide.jpg';
import { SITE_CONFIG } from '../../data/siteConfig';
import { ABOUT_INTRO_POINTS } from '../../data/about';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import './MissionSection.css';

function MissionSection() {
  return (
    <>
      {/* Introduction Section */}
      <section className="about-intro" aria-label="Introduction">
        <Container>
          <div className="about-intro__grid">
            <Reveal className="about-intro__content">
              <SectionHeading
                eyebrow={`WHO WE ARE · ${SITE_CONFIG.brandName}`}
                title="More Than Just Applications."
                description={`${SITE_CONFIG.brandName} is designed to give international students a structured, transparent starting point—helping you understand your options calmly rather than rushing into decisions.`}
                tone="dark"
              />

              <ul className="about-intro__list">
                {ABOUT_INTRO_POINTS.map((point) => (
                  <li key={point} className="about-intro__item">
                    <Check size={16} className="about-intro__check" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={90} className="about-intro__media-wrap">
              <img
                src={studyGuideImg}
                alt="International student reviewing study abroad options and university prospectuses beside a sunlit window"
                className="about-intro__image"
                loading="lazy"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Our Mission */}
      <section className="about-mission" aria-label="Our Mission">
        <Container>
          <Reveal className="about-mission__inner">
            <div className="about-mission__left">
              <p className="about-mission__eyebrow">OUR MISSION</p>
              <h2 className="about-mission__title">
                Making Study Abroad Decisions Clearer.
              </h2>
            </div>

            <div className="about-mission__right">
              <p className="about-mission__text">
                Our mission is to make study abroad information easier to explore and
                help students make informed decisions based on their academic
                background, interests, goals, destination preferences, and available
                options.
              </p>
              <p className="about-mission__sub">
                We focus on clarity over hype—organizing destinations, institutions,
                degrees, and funding information so students can evaluate realistic
                pathways with confidence.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

export default MissionSection;

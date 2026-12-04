import { ABOUT_SERVICES } from '../../data/about';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import './ServicesOverview.css';

function ServicesOverview() {
  return (
    <>
      <section className="about-services" aria-label="What We Help With">
        <Container>
          <div className="about-services__layout">
            <Reveal className="about-services__intro">
              <SectionHeading
                eyebrow="SERVICES OVERVIEW"
                title="What We Help With"
                description="Focused advisory support across the core stages of exploring and preparing for international study."
                tone="dark"
              />
            </Reveal>

            <ul className="about-services__list">
              {ABOUT_SERVICES.map((service, index) => (
                <Reveal
                  key={service.title}
                  as="li"
                  delay={index * 45}
                  className="about-services__item"
                >
                  <span className="about-services__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="about-services__title">{service.title}</h3>
                    <p className="about-services__desc">{service.description}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Student-Centered Statement */}
      <section className="about-statement" aria-label="Student-Centered Statement">
        <Container>
          <Reveal className="about-statement__inner">
            <p className="about-statement__eyebrow">STUDENT-FIRST PHILOSOPHY</p>
            <h2 className="about-statement__title">Your Goals Come First.</h2>
            <blockquote className="about-statement__quote">
              “Every student&apos;s academic background, budget, interests, and future
              plans are different. Our goal is to help you understand your options
              instead of giving everyone the same path.”
            </blockquote>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

export default ServicesOverview;

import { ABOUT_VISION_PILLARS } from '../../data/about';
import Container from '../Container/Container';
import Reveal from '../Reveal/Reveal';
import './VisionSection.css';

function VisionSection() {
  return (
    <section className="about-vision" aria-label="Our Vision">
      <Container>
        <div className="about-vision__grid">
          <Reveal className="about-vision__header">
            <p className="about-vision__eyebrow">OUR VISION</p>
            <h2 className="about-vision__title">
              Helping Students Think Beyond Borders.
            </h2>
            <p className="about-vision__lead">
              We envision an international education landscape where students plan
              their studies thoughtfully—supported by accessible information and
              patient, individualized guidance.
            </p>
          </Reveal>

          <ul className="about-vision__pillars">
            {ABOUT_VISION_PILLARS.map((pillar, index) => (
              <Reveal
                key={pillar}
                as="li"
                delay={index * 60}
                className="about-vision__pillar"
              >
                <span className="about-vision__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="about-vision__label">{pillar}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export default VisionSection;

import { ABOUT_APPROACH_PRINCIPLES } from '../../data/about';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import './ApproachSection.css';

function ApproachSection() {
  return (
    <section className="about-approach" aria-label="Our Approach">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="OUR APPROACH"
            title="Simple. Clear. Student-Focused."
            tone="dark"
          />
        </Reveal>

        <div className="about-approach__grid">
          {ABOUT_APPROACH_PRINCIPLES.map((item, index) => (
            <Reveal
              key={item.number}
              delay={index * 70}
              className="about-approach__card"
            >
              <span className="about-approach__num">{item.number}</span>
              <h3 className="about-approach__title">{item.title}</h3>
              <p className="about-approach__description">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ApproachSection;

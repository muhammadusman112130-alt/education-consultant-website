import { Award, FileCheck2, Globe2, GraduationCap, UserCheck } from 'lucide-react';
import { ABOUT_WHY_CHOOSE_US } from '../../data/about';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import './WhyChooseUs.css';

const ICON_MAP = {
  UserCheck,
  Globe2,
  GraduationCap,
  Award,
  FileCheck2,
};

function WhyChooseUs() {
  return (
    <section className="about-why" aria-label="Why Students Choose to Work With Us">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="WHY WORK WITH US"
            title="Why Students Choose to Work With Us"
            description="Practical, student-first guidance designed to clarify your options at every stage—without false promises or one-size-fits-all shortcuts."
            tone="dark"
          />
        </Reveal>

        <div className="about-why__grid">
          {ABOUT_WHY_CHOOSE_US.map((item, index) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <Reveal key={item.id} delay={index * 60} className="about-why__card">
                <span className="about-why__icon" aria-hidden="true">
                  {Icon && <Icon size={20} strokeWidth={1.75} />}
                </span>
                <h3 className="about-why__title">{item.title}</h3>
                <p className="about-why__description">{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default WhyChooseUs;

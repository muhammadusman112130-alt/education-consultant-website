import { Compass, FileCheck2, Award, PlaneTakeoff } from 'lucide-react';
import { WHY_CHOOSE_US_ITEMS } from '../../data/homeContent';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import './WhyChooseUs.css';

const ICON_MAP = {
  Compass,
  FileCheck2,
  Award,
  PlaneTakeoff,
};

function WhyChooseUs() {
  return (
    <section className="why-choose-us" aria-labelledby="why-choose-us-heading">
      <Container>
        <div className="why-choose-us__grid">
          <Reveal className="why-choose-us__intro">
            <SectionHeading
              eyebrow="WHY CHOOSE US"
              title="Guidance Beyond Applications."
              description="We help students make informed decisions about where to study, what to study, and how to move forward."
              tone="dark"
            />
          </Reveal>

          <div className="why-choose-us__list">
            {WHY_CHOOSE_US_ITEMS.map((item, index) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <Reveal
                  key={item.number}
                  delay={index * 70}
                  className="why-choose-us__item"
                >
                  <div className="why-choose-us__meta">
                    <span className="why-choose-us__number">{item.number}</span>
                    <span className="why-choose-us__icon-box" aria-hidden="true">
                      {Icon && <Icon size={20} strokeWidth={1.75} />}
                    </span>
                  </div>
                  <div className="why-choose-us__body">
                    <h3 className="why-choose-us__title">{item.title}</h3>
                    <p className="why-choose-us__description">{item.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default WhyChooseUs;

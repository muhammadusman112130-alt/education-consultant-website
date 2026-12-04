import { ArrowRight } from 'lucide-react';
import uniCampusImg from '../../assets/uni-north-america.jpg';
import studyHallImg from '../../assets/blog-guide.jpg';
import Container from '../Container/Container';
import Button from '../Button/Button';
import './UniversityProgramSection.css';

function UniversityProgramSection() {
  return (
    <section className="sa-uni-prog" aria-label="University and Program Selection">
      <Container>
        <div className="sa-uni-prog__grid">
          <article className="sa-split-panel">
            <div className="sa-split-panel__media">
              <img
                src={uniCampusImg}
                alt="Modern international university campus building"
                className="sa-split-panel__image"
                loading="lazy"
              />
            </div>
            <div className="sa-split-panel__body">
              <p className="sa-split-panel__eyebrow">INSTITUTIONS</p>
              <h2 className="sa-split-panel__title">Find the Right University</h2>
              <p className="sa-split-panel__text">
                Compare universities across countries and cities, review study levels
                and subject strengths, and understand what makes each campus a strong
                academic fit.
              </p>
              <div className="sa-split-panel__action">
                <Button
                  to="/universities"
                  variant="dark"
                  size="md"
                  icon={<ArrowRight size={16} />}
                >
                  Explore Universities
                </Button>
              </div>
            </div>
          </article>

          <article className="sa-split-panel">
            <div className="sa-split-panel__media">
              <img
                src={studyHallImg}
                alt="Student reviewing academic study options and prospectuses"
                className="sa-split-panel__image"
                loading="lazy"
              />
            </div>
            <div className="sa-split-panel__body">
              <p className="sa-split-panel__eyebrow">DEGREES</p>
              <h2 className="sa-split-panel__title">Choose the Right Program</h2>
              <p className="sa-split-panel__text">
                Filter degrees by level, academic discipline, typical duration, and
                study mode to shortlist courses aligned with your academic background
                and future career goals.
              </p>
              <div className="sa-split-panel__action">
                <Button
                  to="/programs"
                  variant="primary"
                  size="md"
                  icon={<ArrowRight size={16} />}
                >
                  Explore Programs
                </Button>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}

export default UniversityProgramSection;

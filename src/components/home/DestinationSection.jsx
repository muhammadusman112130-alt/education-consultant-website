import { ArrowRight } from 'lucide-react';
import { STUDY_DESTINATIONS } from '../../data/destinations';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import DestinationCard from '../DestinationCard/DestinationCard';
import Reveal from '../Reveal/Reveal';
import './DestinationSection.css';

function DestinationSection() {
  return (
    <section id="destinations" className="destinations-section" aria-label="Study Destinations">
      <Container>
        <Reveal>
          <div className="destinations-section__header">
            <SectionHeading
              eyebrow="STUDY DESTINATIONS"
              title="Where will your journey take you?"
              description="Explore leading study destinations and discover the opportunities available for your academic future."
              tone="dark"
            />
            <Button
              to="/countries"
              variant="outline-dark"
              size="md"
              icon={<ArrowRight size={16} />}
              className="destinations-section__all-btn"
            >
              All Destinations
            </Button>
          </div>
        </Reveal>

        <div className="destinations-grid">
          {STUDY_DESTINATIONS.map((destination, index) => (
            <Reveal key={destination.id} delay={index * 60}>
              <DestinationCard destination={destination} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default DestinationSection;

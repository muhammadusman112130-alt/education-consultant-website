import { Users } from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './TeamSection.css';

function TeamSection() {
  return (
    <section className="about-team" aria-label="Meet Our Team">
      <Container>
        <SectionHeading
          eyebrow="ADVISORY TEAM"
          title="Meet Our Team"
          tone="dark"
        />

        <div className="about-team__placeholder">
          <span className="about-team__icon" aria-hidden="true">
            <Users size={24} strokeWidth={1.6} />
          </span>
          <h3 className="about-team__heading">Team profiles coming soon</h3>
          <p className="about-team__text">
            Our team information will be added here. Real advisor profiles,
            specializations, and office contacts will be populated directly from
            verified records.
          </p>
        </div>
      </Container>
    </section>
  );
}

export default TeamSection;

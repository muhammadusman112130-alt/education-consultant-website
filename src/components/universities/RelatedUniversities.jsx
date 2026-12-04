import { getRelatedUniversities } from '../../data/universities';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import UniversityCard from './UniversityCard';
import './RelatedUniversities.css';

function RelatedUniversities({ currentUniversity }) {
  const related = getRelatedUniversities(currentUniversity, 3);

  return (
    <section className="related-universities" aria-label="Explore More Universities">
      <Container>
        <div className="related-universities__header">
          <SectionHeading
            eyebrow="CONTINUE EXPLORING"
            title="Explore More Universities"
            tone="dark"
          />
        </div>

        <div className="related-universities__grid">
          {related.map((uni) => (
            <UniversityCard key={uni.id} university={uni} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default RelatedUniversities;

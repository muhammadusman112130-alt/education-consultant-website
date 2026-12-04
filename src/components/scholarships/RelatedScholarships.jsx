import { getRelatedScholarships } from '../../data/scholarships';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import ScholarshipCard from './ScholarshipCard';
import './RelatedScholarships.css';

function RelatedScholarships({ currentScholarship }) {
  const related = getRelatedScholarships(currentScholarship, 3);

  return (
    <section className="related-scholarships" aria-label="Explore More Scholarships">
      <Container>
        <div className="related-scholarships__header">
          <SectionHeading
            eyebrow="CONTINUE EXPLORING"
            title="Explore More Scholarships"
            tone="dark"
          />
        </div>

        <div className="related-scholarships__grid">
          {related.map((scholarship) => (
            <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default RelatedScholarships;

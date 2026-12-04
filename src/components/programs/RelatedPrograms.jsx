import { getRelatedPrograms } from '../../data/programs';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import ProgramCard from './ProgramCard';
import './RelatedPrograms.css';

function RelatedPrograms({ currentProgram }) {
  const related = getRelatedPrograms(currentProgram, 3);

  return (
    <section className="related-programs" aria-label="Explore Related Programs">
      <Container>
        <div className="related-programs__header">
          <SectionHeading
            eyebrow="CONTINUE EXPLORING"
            title="Explore Related Programs"
            tone="dark"
          />
        </div>

        <div className="related-programs__grid">
          {related.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default RelatedPrograms;

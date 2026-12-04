import { Check } from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './ProgramHighlights.css';

function ProgramHighlights({ highlights }) {
  return (
    <section className="prog-highlights" aria-label="What You Will Study">
      <Container>
        <SectionHeading
          eyebrow="CURRICULUM PREVIEW"
          title="What You Will Study"
          description="Illustrative subject areas for this demo program profile. Exact module structures vary by institution."
          tone="dark"
        />

        <ul className="prog-highlights__grid">
          {highlights.map((topic, index) => (
            <li key={topic} className="prog-highlights__item">
              <span className="prog-highlights__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="prog-highlights__label">{topic}</span>
              <Check size={16} className="prog-highlights__check" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default ProgramHighlights;

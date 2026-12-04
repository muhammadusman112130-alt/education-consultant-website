import { AlertCircle } from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './ProgramRequirements.css';

function ProgramRequirements({ program }) {
  const categories = [
    { title: 'Academic Background', value: program.entryRequirements.academic },
    { title: 'English Language', value: program.entryRequirements.englishLanguage },
    { title: 'Required Documents', value: program.entryRequirements.documents },
    { title: 'Additional Requirements', value: program.entryRequirements.additional },
  ];

  return (
    <section className="prog-requirements" aria-label="Entry Requirements">
      <Container>
        <SectionHeading
          eyebrow="ADMISSIONS CRITERIA"
          title="Entry Requirements"
          description="Sample application guidance for this demo program profile."
          tone="dark"
        />

        <div className="prog-requirements__grid">
          {categories.map((item) => (
            <div key={item.title} className="prog-requirements__card">
              <h3 className="prog-requirements__title">{item.title}</h3>
              <p className="prog-requirements__text">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="prog-requirements__notice" role="note">
          <AlertCircle size={18} className="prog-requirements__notice-icon" aria-hidden="true" />
          <p>
            Requirements vary by university and program. Always verify the latest
            requirements with the institution before applying.
          </p>
        </div>
      </Container>
    </section>
  );
}

export default ProgramRequirements;

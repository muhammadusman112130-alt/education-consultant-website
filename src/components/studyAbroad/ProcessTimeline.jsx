import { STUDY_ABROAD_STAGES } from '../../data/studyAbroad';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import ProcessStep from './ProcessStep';
import './ProcessTimeline.css';

function ProcessTimeline() {
  return (
    <section className="sa-timeline-section" aria-label="Study Abroad Process Overview">
      <Container>
        <div className="sa-timeline__layout">
          <div className="sa-timeline__intro">
            <SectionHeading
              eyebrow="STEP-BY-STEP PROCESS"
              title="Eight clear stages from research to arrival."
              description="Every international study journey follows a structured rhythm. Explore each stage to understand how planning, applications, funding, and preparation connect."
              tone="dark"
            />
          </div>

          <div className="sa-timeline__list">
            {STUDY_ABROAD_STAGES.map((stage, index) => (
              <ProcessStep key={stage.number} stage={stage} index={index} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ProcessTimeline;

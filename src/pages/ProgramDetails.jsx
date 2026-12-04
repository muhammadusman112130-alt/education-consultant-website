import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getProgramBySlug } from '../data/programs';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Container from '../components/Container/Container';
import Button from '../components/Button/Button';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import ProgramHero from '../components/programs/ProgramHero';
import ProgramOverview from '../components/programs/ProgramOverview';
import ProgramHighlights from '../components/programs/ProgramHighlights';
import ProgramRequirements from '../components/programs/ProgramRequirements';
import ProgramIntakes from '../components/programs/ProgramIntakes';
import ProgramTuition from '../components/programs/ProgramTuition';
import ConsultationCTA from '../components/home/ConsultationCTA';
import RelatedPrograms from '../components/programs/RelatedPrograms';
import './ProgramDetails.css';

function ProgramDetails() {
  const { programSlug } = useParams();
  const program = getProgramBySlug(programSlug);

  useDocumentTitle(
    program
      ? `${program.name} | Programs`
      : 'Program Not Found | Education Abroad'
  );

  if (!program) {
    return (
      <div className="prog-not-found">
        <section className="prog-not-found__hero">
          <Container>
            <p className="prog-not-found__eyebrow">PROGRAM NOT FOUND</p>
            <h1 className="prog-not-found__title">
              We could not find that study program.
            </h1>
            <p className="prog-not-found__text">
              Explore our study programs directory to search and filter degrees across
              universities and destinations.
            </p>
            <div className="prog-not-found__actions">
              <Button
                to="/programs"
                variant="primary"
                size="lg"
                icon={<ArrowLeft size={18} />}
              >
                Back to Programs
              </Button>
            </div>
          </Container>
        </section>
      </div>
    );
  }

  return (
    <div className="program-details">
      <ProgramHero program={program} />
      <ProgramOverview program={program} />
      <ProgramHighlights highlights={program.highlights} />
      <ProgramRequirements program={program} />

      <section className="prog-planning" aria-label="Intakes and Tuition Information">
        <Container>
          <div className="prog-planning__grid">
            <ProgramIntakes intakePeriods={program.intakePeriods} />
            <ProgramTuition tuitionInfo={program.tuitionInfo} />
          </div>
        </Container>
      </section>

      <section className="prog-scholarships" aria-label="Scholarship Opportunities">
        <Container>
          <div className="prog-scholarships__header">
            <SectionHeading
              eyebrow="FINANCIAL SUPPORT"
              title="Scholarship Opportunities"
              description={`Sample scholarship opportunities associated with ${program.field} study in ${program.country}. Current availability and deadlines must be verified directly.`}
              tone="dark"
            />
          </div>

          <div className="prog-scholarships__grid">
            {program.scholarshipInfo.map((scholarship) => (
              <article key={scholarship.id} className="prog-scholarship-card">
                <div>
                  <span className="prog-scholarship-card__badge">Demo Listing</span>
                  <h3 className="prog-scholarship-card__title">{scholarship.name}</h3>
                  <p className="prog-scholarship-card__description">
                    {scholarship.description}
                  </p>
                  <p className="prog-scholarship-card__eligibility">
                    <strong>Eligibility summary:</strong> {scholarship.eligibility}
                  </p>
                </div>

                <Link to="/scholarships" className="prog-scholarship-card__cta">
                  <span>Learn More</span>
                  <ArrowRight
                    size={16}
                    className="prog-scholarship-card__cta-icon"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ConsultationCTA
        eyebrow="NEED GUIDANCE?"
        title="Not sure which program is right for you?"
        description="Share your academic background and goals with us and get initial guidance on suitable study options."
      />
      <RelatedPrograms currentProgram={program} />
    </div>
  );
}

export default ProgramDetails;

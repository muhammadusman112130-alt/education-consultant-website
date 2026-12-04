import { ArrowRight } from 'lucide-react';
import Container from '../Container/Container';
import Button from '../Button/Button';
import './ScholarshipCTA.css';

function ScholarshipCTA() {
  return (
    <section className="sa-scholarship-cta" aria-label="Scholarship Information">
      <Container>
        <div className="sa-scholarship-cta__box">
          <div className="sa-scholarship-cta__content">
            <p className="sa-scholarship-cta__eyebrow">FUNDING OPTIONS</p>
            <h2 className="sa-scholarship-cta__title">
              Make Your Education More Affordable
            </h2>
            <p className="sa-scholarship-cta__text">
              Explore scholarship opportunities and funding options that may help
              support your studies. Eligibility, coverage, and deadlines vary across
              institutions and are never guaranteed.
            </p>
          </div>

          <div className="sa-scholarship-cta__action">
            <Button
              to="/scholarships"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Explore Scholarships
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ScholarshipCTA;

import { useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getScholarshipBySlug } from '../data/scholarships';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Container from '../components/Container/Container';
import Button from '../components/Button/Button';
import ScholarshipHero from '../components/scholarships/ScholarshipHero';
import ScholarshipOverview from '../components/scholarships/ScholarshipOverview';
import ScholarshipBenefits from '../components/scholarships/ScholarshipBenefits';
import ScholarshipEligibility from '../components/scholarships/ScholarshipEligibility';
import ScholarshipApplication from '../components/scholarships/ScholarshipApplication';
import ConsultationCTA from '../components/home/ConsultationCTA';
import RelatedScholarships from '../components/scholarships/RelatedScholarships';
import './ScholarshipDetails.css';

function ScholarshipDetails() {
  const { scholarshipSlug } = useParams();
  const scholarship = getScholarshipBySlug(scholarshipSlug);

  useDocumentTitle(
    scholarship
      ? `${scholarship.name} | Scholarships`
      : 'Scholarship Not Found | Study Abroad'
  );

  if (!scholarship) {
    return (
      <div className="sch-not-found">
        <section className="sch-not-found__hero">
          <Container>
            <p className="sch-not-found__eyebrow">SCHOLARSHIP NOT FOUND</p>
            <h1 className="sch-not-found__title">
              We could not find that scholarship profile.
            </h1>
            <p className="sch-not-found__text">
              Explore our scholarships directory to filter funding options by
              country, degree level, field of study, type, or university.
            </p>
            <div className="sch-not-found__actions">
              <Button
                to="/scholarships"
                variant="primary"
                size="lg"
                icon={<ArrowLeft size={18} />}
              >
                Back to Scholarships
              </Button>
            </div>
          </Container>
        </section>
      </div>
    );
  }

  return (
    <div className="scholarship-details">
      <ScholarshipHero scholarship={scholarship} />
      <ScholarshipOverview scholarship={scholarship} />
      <ScholarshipBenefits scholarship={scholarship} />
      <ScholarshipEligibility scholarship={scholarship} />
      <ScholarshipApplication scholarship={scholarship} />
      <ConsultationCTA
        eyebrow="SCHOLARSHIP GUIDANCE"
        title="Not sure which scholarship is right for you?"
        description="Get guidance based on your academic background, preferred destination, program, and study goals."
      />
      <RelatedScholarships currentScholarship={scholarship} />
    </div>
  );
}

export default ScholarshipDetails;

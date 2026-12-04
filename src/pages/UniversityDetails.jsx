import { useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getUniversityBySlug } from '../data/universities';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Container from '../components/Container/Container';
import Button from '../components/Button/Button';
import UniversityHero from '../components/universities/UniversityHero';
import UniversityOverview from '../components/universities/UniversityOverview';
import UniversityPrograms from '../components/universities/UniversityPrograms';
import UniversityAdmissions from '../components/universities/UniversityAdmissions';
import UniversityScholarships from '../components/universities/UniversityScholarships';
import ConsultationCTA from '../components/home/ConsultationCTA';
import RelatedUniversities from '../components/universities/RelatedUniversities';
import './UniversityDetails.css';

function UniversityDetails() {
  const { universitySlug } = useParams();
  const university = getUniversityBySlug(universitySlug);

  useDocumentTitle(
    university
      ? `${university.name} | Universities`
      : 'University Not Found | Study Abroad'
  );

  if (!university) {
    return (
      <div className="uni-not-found">
        <section className="uni-not-found__hero">
          <Container>
            <p className="uni-not-found__eyebrow">UNIVERSITY NOT FOUND</p>
            <h1 className="uni-not-found__title">
              We could not find that university profile.
            </h1>
            <p className="uni-not-found__text">
              Explore our universities directory to filter institutions by country,
              study level, field, or city.
            </p>
            <div className="uni-not-found__actions">
              <Button
                to="/universities"
                variant="primary"
                size="lg"
                icon={<ArrowLeft size={18} />}
              >
                Back to Universities
              </Button>
            </div>
          </Container>
        </section>
      </div>
    );
  }

  return (
    <div className="university-details">
      <UniversityHero university={university} />
      <UniversityOverview university={university} />
      <UniversityPrograms university={university} />
      <UniversityAdmissions university={university} />
      <UniversityScholarships university={university} />
      <ConsultationCTA
        eyebrow="NEED GUIDANCE?"
        title="Need help choosing the right university?"
        description="Our consultants can help you understand your options based on your academic goals."
      />
      <RelatedUniversities currentUniversity={university} />
    </div>
  );
}

export default UniversityDetails;

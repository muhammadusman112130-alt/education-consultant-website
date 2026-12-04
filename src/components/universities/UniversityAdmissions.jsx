import { AlertCircle } from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './UniversityAdmissions.css';

function UniversityAdmissions({ university }) {
  const categories = [
    {
      title: 'Academic Requirements',
      content: university.admissionOverview.academic,
    },
    {
      title: 'English Language',
      content: university.admissionOverview.englishLanguage,
    },
    {
      title: 'Required Documents',
      content: university.admissionOverview.documents,
    },
    {
      title: 'Application Process',
      content: university.admissionOverview.applicationProcess,
    },
  ];

  return (
    <section className="uni-admissions" aria-label="Admission Overview">
      <Container>
        <SectionHeading
          eyebrow="ENTRY CRITERIA"
          title="Admission Overview"
          description="General entry guidance based on demo institutional data."
          tone="dark"
        />

        <div className="uni-admissions__grid">
          {categories.map((cat) => (
            <div key={cat.title} className="uni-admissions__card">
              <h3 className="uni-admissions__title">{cat.title}</h3>
              <p className="uni-admissions__text">{cat.content}</p>
            </div>
          ))}
        </div>

        <div className="uni-admissions__notice" role="note">
          <AlertCircle size={18} className="uni-admissions__notice-icon" aria-hidden="true" />
          <p>
            Admission requirements vary by program and applicant profile. Always verify
            requirements with the university before applying.
          </p>
        </div>
      </Container>
    </section>
  );
}

export default UniversityAdmissions;

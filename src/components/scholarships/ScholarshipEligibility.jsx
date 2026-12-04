import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { getRelatedProgramsForScholarship } from '../../data/scholarships';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './ScholarshipEligibility.css';

function ScholarshipEligibility({ scholarship }) {
  const relatedPrograms = getRelatedProgramsForScholarship(scholarship, 3);

  const eligibilityItems = [
    { label: 'Degree Level', value: scholarship.degreeLevel },
    { label: 'Field of Study', value: scholarship.field },
    {
      label: 'Academic Requirements',
      value: scholarship.eligibilityDetails.academicRequirements,
    },
    {
      label: 'Country / International Eligibility',
      value: scholarship.eligibilityDetails.countryEligibility,
    },
    {
      label: 'Other Requirements',
      value: scholarship.eligibilityDetails.otherRequirements,
    },
  ];

  return (
    <section className="sch-eligibility" aria-label="Eligibility and Requirements">
      <Container>
        <div className="sch-eligibility__grid">
          <div>
            <SectionHeading
              eyebrow="WHO CAN APPLY"
              title="Eligibility"
              description="Demo eligibility summary. Official conditions are set by the awarding institution."
              tone="dark"
            />

            <dl className="sch-eligibility__list">
              {eligibilityItems.map((item) => (
                <div key={item.label} className="sch-eligibility__row">
                  <dt className="sch-eligibility__term">{item.label}</dt>
                  <dd className="sch-eligibility__desc">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="sch-eligibility__right">
            <div className="sch-requirements-box">
              <p className="sch-requirements-box__eyebrow">CHECKLIST</p>
              <h3 className="sch-requirements-box__title">Important Requirements</h3>
              <ul className="sch-requirements-box__list">
                {scholarship.requirements.map((req) => (
                  <li key={req} className="sch-requirements-box__item">
                    <Check size={16} className="sch-requirements-box__check" aria-hidden="true" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sch-programs-box">
              <p className="sch-programs-box__eyebrow">CONNECTED DEGREES</p>
              <h3 className="sch-programs-box__title">Related Study Areas</h3>
              <p className="sch-programs-box__desc">
                Field focus: <strong>{scholarship.field}</strong> ({scholarship.degreeLevel})
              </p>

              {relatedPrograms.length > 0 ? (
                <ul className="sch-programs-box__links">
                  {relatedPrograms.map((program) => (
                    <li key={program.id}>
                      <Link
                        to={`/programs/${program.slug}`}
                        className="sch-programs-box__link"
                      >
                        <div>
                          <span className="sch-programs-box__prog-name">
                            {program.name}
                          </span>
                          <span className="sch-programs-box__prog-uni">
                            {program.university}
                          </span>
                        </div>
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <Link to="/programs" className="sch-programs-box__all">
                  <span>Browse All Programs</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ScholarshipEligibility;

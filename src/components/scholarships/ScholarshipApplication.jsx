import { ExternalLink, ShieldCheck } from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './ScholarshipApplication.css';

function ScholarshipApplication({ scholarship }) {
  return (
    <section className="sch-application" aria-label="Application Process and Official Verification">
      <Container>
        <div className="sch-application__grid">
          <div>
            <SectionHeading
              eyebrow="APPLICATION STEPS"
              title="Application Process"
              description="Editable sample steps for planning. Official timelines and procedures vary by institution."
              tone="dark"
            />

            <ol className="sch-application__steps">
              {scholarship.applicationProcess.map((step, index) => (
                <li key={step} className="sch-application__step">
                  <span className="sch-application__step-num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="sch-application__step-text">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <aside
            id="official-verification"
            className="sch-verify-box"
            aria-label="Official Scholarship Verification"
          >
            <span className="sch-verify-box__icon" aria-hidden="true">
              <ShieldCheck size={24} />
            </span>
            <p className="sch-verify-box__eyebrow">OFFICIAL VERIFICATION</p>
            <h2 className="sch-verify-box__title">
              Always verify the scholarship details before applying.
            </h2>
            <p className="sch-verify-box__text">
              Funding amounts, deadlines, and eligibility rules may change each intake
              cycle. Always confirm details directly on the awarding authority&apos;s
              official website.
            </p>

            <div className="sch-verify-box__action">
              {scholarship.website ? (
                <a
                  href={scholarship.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sch-verify-box__btn"
                >
                  <span>Visit Official Website</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              ) : (
                <div>
                  <button
                    type="button"
                    className="sch-verify-box__btn sch-verify-box__btn--coming-soon"
                    disabled
                    aria-disabled="true"
                  >
                    <span>Official Website Coming Soon</span>
                  </button>
                  <p className="sch-verify-box__note">
                    Verified official scholarship link will be connected once live
                    backend records are added.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

export default ScholarshipApplication;

import { Link } from 'react-router-dom';
import {
  MapPin,
  Globe2,
  GraduationCap,
  Layers,
  Calendar,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './UniversityOverview.css';

function UniversityOverview({ university }) {
  return (
    <>
      <section className="uni-overview" aria-label="About the University">
        <Container>
          <div className="uni-overview__grid">
            <div className="uni-overview__main">
              <SectionHeading
                eyebrow="INSTITUTION PROFILE"
                title="About the University"
                description={university.overview}
                tone="dark"
              />

              <div className="uni-overview__website-box">
                <p className="uni-overview__website-label">OFFICIAL RESOURCE</p>
                {university.website ? (
                  <a
                    href={university.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uni-overview__website-btn"
                  >
                    <span>Visit Official University Website</span>
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <div>
                    <button
                      type="button"
                      className="uni-overview__website-btn uni-overview__website-btn--disabled"
                      disabled
                      aria-disabled="true"
                    >
                      <span>Visit Official University Website</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                    <p className="uni-overview__website-note">
                      Official university website placeholder — verified link will be
                      populated once backend institution records are connected.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <aside className="uni-overview__quick" aria-label="Quick Information">
              <h3 className="uni-overview__quick-heading">Quick Information</h3>
              <dl className="uni-overview__quick-list">
                <div className="uni-overview__quick-row">
                  <dt className="uni-overview__quick-term">
                    <MapPin size={16} aria-hidden="true" />
                    <span>Location</span>
                  </dt>
                  <dd className="uni-overview__quick-val">{university.city}</dd>
                </div>

                <div className="uni-overview__quick-row">
                  <dt className="uni-overview__quick-term">
                    <Globe2 size={16} aria-hidden="true" />
                    <span>Country</span>
                  </dt>
                  <dd className="uni-overview__quick-val">
                    <Link
                      to={`/countries/${university.countrySlug}`}
                      className="uni-overview__country-link"
                    >
                      {university.country}
                    </Link>
                  </dd>
                </div>

                <div className="uni-overview__quick-row">
                  <dt className="uni-overview__quick-term">
                    <GraduationCap size={16} aria-hidden="true" />
                    <span>Study Levels</span>
                  </dt>
                  <dd className="uni-overview__quick-val">
                    {university.studyLevels.join(' · ')}
                  </dd>
                </div>

                <div className="uni-overview__quick-row">
                  <dt className="uni-overview__quick-term">
                    <Layers size={16} aria-hidden="true" />
                    <span>Main Fields</span>
                  </dt>
                  <dd className="uni-overview__quick-val">
                    {university.fields.join(', ')}
                  </dd>
                </div>

                <div className="uni-overview__quick-row">
                  <dt className="uni-overview__quick-term">
                    <Calendar size={16} aria-hidden="true" />
                    <span>Typical Intakes</span>
                  </dt>
                  <dd className="uni-overview__quick-val">
                    {university.intakes.join(' · ')}
                  </dd>
                </div>
              </dl>

              <p className="uni-overview__tuition-note">
                <strong>Indicative Tuition (Demo):</strong> {university.tuitionRange}
              </p>
            </aside>
          </div>
        </Container>
      </section>

      <section className="uni-intakes" aria-label="Typical Intake Periods">
        <Container>
          <div className="uni-intakes__inner">
            <div className="uni-intakes__copy">
              <p className="uni-intakes__eyebrow">ACADEMIC CALENDAR</p>
              <h2 className="uni-intakes__title">Typical Intake Periods</h2>
              <p className="uni-intakes__note">
                Illustrative entry windows shown for planning. Exact intake
                availability depends on the specific degree program and faculty.
              </p>
            </div>

            <div className="uni-intakes__badges">
              {university.intakes.map((intake) => (
                <div key={intake} className="uni-intakes__badge">
                  <Calendar size={18} className="uni-intakes__badge-icon" aria-hidden="true" />
                  <div>
                    <span className="uni-intakes__badge-month">{intake}</span>
                    <span className="uni-intakes__badge-sub">Typical Entry Period</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export default UniversityOverview;

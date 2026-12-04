import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Award,
  Building2,
  Calendar,
  Globe2,
  GraduationCap,
  Layers,
} from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './ScholarshipOverview.css';

function ScholarshipOverview({ scholarship }) {
  return (
    <section className="sch-overview" aria-label="Scholarship Overview">
      <Container>
        <div className="sch-overview__grid">
          <div className="sch-overview__main">
            <SectionHeading
              eyebrow="SCHOLARSHIP OVERVIEW"
              title="Overview"
              description={scholarship.description}
              tone="dark"
            />

            <div className="sch-overview__notice" role="note">
              <AlertCircle size={18} className="sch-overview__notice-icon" aria-hidden="true" />
              <p>
                Demo scholarship information — verify current availability, exact
                funding terms, and deadline on the official website before applying.
              </p>
            </div>
          </div>

          <aside className="sch-overview__quick" aria-label="Scholarship Summary">
            <h2 className="sch-overview__quick-heading">Key Summary</h2>
            <dl className="sch-overview__quick-list">
              <div className="sch-overview__quick-row">
                <dt className="sch-overview__quick-term">
                  <Building2 size={15} aria-hidden="true" />
                  <span>University</span>
                </dt>
                <dd className="sch-overview__quick-val">
                  {scholarship.universitySlug ? (
                    <Link
                      to={`/universities/${scholarship.universitySlug}`}
                      className="sch-overview__link"
                    >
                      {scholarship.university}
                    </Link>
                  ) : (
                    scholarship.university
                  )}
                </dd>
              </div>

              <div className="sch-overview__quick-row">
                <dt className="sch-overview__quick-term">
                  <Globe2 size={15} aria-hidden="true" />
                  <span>Country</span>
                </dt>
                <dd className="sch-overview__quick-val">
                  {scholarship.countrySlug ? (
                    <Link
                      to={`/countries/${scholarship.countrySlug}`}
                      className="sch-overview__link"
                    >
                      {scholarship.country}
                    </Link>
                  ) : (
                    scholarship.country
                  )}
                </dd>
              </div>

              <div className="sch-overview__quick-row">
                <dt className="sch-overview__quick-term">
                  <GraduationCap size={15} aria-hidden="true" />
                  <span>Degree Level</span>
                </dt>
                <dd className="sch-overview__quick-val">{scholarship.degreeLevel}</dd>
              </div>

              <div className="sch-overview__quick-row">
                <dt className="sch-overview__quick-term">
                  <Layers size={15} aria-hidden="true" />
                  <span>Field of Study</span>
                </dt>
                <dd className="sch-overview__quick-val">{scholarship.field}</dd>
              </div>

              <div className="sch-overview__quick-row">
                <dt className="sch-overview__quick-term">
                  <Award size={15} aria-hidden="true" />
                  <span>Scholarship Type</span>
                </dt>
                <dd className="sch-overview__quick-val">{scholarship.scholarshipType}</dd>
              </div>

              <div className="sch-overview__quick-row">
                <dt className="sch-overview__quick-term">
                  <Calendar size={15} aria-hidden="true" />
                  <span>Deadline</span>
                </dt>
                <dd className="sch-overview__quick-val">{scholarship.deadline}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  );
}

export default ScholarshipOverview;

import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Clock,
  Globe2,
  GraduationCap,
  Layers,
  MapPin,
  Briefcase,
} from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './ProgramOverview.css';

function ProgramOverview({ program }) {
  return (
    <section className="prog-overview" aria-label="About This Program">
      <Container>
        <div className="prog-overview__grid">
          <div className="prog-overview__main">
            <SectionHeading
              eyebrow="PROGRAM OVERVIEW"
              title="About This Program"
              description={program.overview}
              tone="dark"
            />

            <div className="prog-overview__connections">
              <div className="prog-overview__connect-card">
                <p className="prog-overview__connect-eyebrow">OFFERED BY</p>
                <h3 className="prog-overview__connect-title">{program.university}</h3>
                <p className="prog-overview__connect-meta">
                  {program.city}, {program.country}
                </p>
                <Link
                  to={`/universities/${program.universitySlug}`}
                  className="prog-overview__connect-link"
                >
                  <span>View University</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <div className="prog-overview__connect-card">
                <p className="prog-overview__connect-eyebrow">STUDY DESTINATION</p>
                <h3 className="prog-overview__connect-title">{program.country}</h3>
                <p className="prog-overview__connect-meta">
                  Destination overview, tuition &amp; visa guidance
                </p>
                <Link
                  to={`/countries/${program.countrySlug}`}
                  className="prog-overview__connect-link"
                >
                  <span>Explore {program.country}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <aside className="prog-overview__quick" aria-label="Quick Information">
            <h3 className="prog-overview__quick-heading">Quick Information</h3>
            <dl className="prog-overview__quick-list">
              <div className="prog-overview__quick-row">
                <dt className="prog-overview__quick-term">
                  <GraduationCap size={16} aria-hidden="true" />
                  <span>Degree Level</span>
                </dt>
                <dd className="prog-overview__quick-val">{program.degreeLevel}</dd>
              </div>

              <div className="prog-overview__quick-row">
                <dt className="prog-overview__quick-term">
                  <Layers size={16} aria-hidden="true" />
                  <span>Field</span>
                </dt>
                <dd className="prog-overview__quick-val">{program.field}</dd>
              </div>

              <div className="prog-overview__quick-row">
                <dt className="prog-overview__quick-term">
                  <Clock size={16} aria-hidden="true" />
                  <span>Duration</span>
                </dt>
                <dd className="prog-overview__quick-val">{program.duration}</dd>
              </div>

              <div className="prog-overview__quick-row">
                <dt className="prog-overview__quick-term">
                  <Briefcase size={16} aria-hidden="true" />
                  <span>Study Mode</span>
                </dt>
                <dd className="prog-overview__quick-val">{program.studyMode}</dd>
              </div>

              <div className="prog-overview__quick-row">
                <dt className="prog-overview__quick-term">
                  <MapPin size={16} aria-hidden="true" />
                  <span>Location</span>
                </dt>
                <dd className="prog-overview__quick-val">
                  {program.city},{' '}
                  <Link
                    to={`/countries/${program.countrySlug}`}
                    className="prog-overview__inline-link"
                  >
                    {program.country}
                  </Link>
                </dd>
              </div>

              <div className="prog-overview__quick-row">
                <dt className="prog-overview__quick-term">
                  <Building2 size={16} aria-hidden="true" />
                  <span>University</span>
                </dt>
                <dd className="prog-overview__quick-val">
                  <Link
                    to={`/universities/${program.universitySlug}`}
                    className="prog-overview__inline-link"
                  >
                    {program.university}
                  </Link>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  );
}

export default ProgramOverview;

import {
  BookOpen,
  GraduationCap,
  Calendar,
  Globe2,
  AlertCircle,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './CountryInfo.css';

function CountryInfo({ country }) {
  const overviewBlocks = [
    {
      icon: BookOpen,
      label: 'Popular Programs',
      value: country.popularPrograms.slice(0, 4).join(', '),
    },
    {
      icon: GraduationCap,
      label: 'Study Levels',
      value: country.studyLevels.join(' · '),
    },
    {
      icon: Calendar,
      label: 'Typical Intakes',
      value: country.intakes.join(' / '),
    },
    {
      icon: Globe2,
      label: 'Study Environment',
      value: country.studyEnvironment,
    },
  ];

  const requirementCategories = [
    { label: 'Academic Requirements', value: country.admissionRequirements.academic },
    { label: 'English Language', value: country.admissionRequirements.englishLanguage },
    { label: 'Documents', value: country.admissionRequirements.documents },
    { label: 'Other Requirements', value: country.admissionRequirements.other },
  ];

  return (
    <>
      {/* 1. Why Study in [Country]? */}
      <section className="country-overview" aria-label={`Why Study in ${country.name}`}>
        <Container>
          <div className="country-overview__grid">
            <div className="country-overview__main">
              <SectionHeading
                eyebrow="DESTINATION OVERVIEW"
                title={`Why Study in ${country.name}?`}
                description={country.overview}
                tone="dark"
              />

              <ul className="country-overview__highlights">
                {country.whyStudy.map((point) => (
                  <li key={point.title} className="country-overview__highlight">
                    <h3 className="country-overview__highlight-title">{point.title}</h3>
                    <p className="country-overview__highlight-text">{point.description}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="country-overview__blocks">
              {overviewBlocks.map((block) => {
                const Icon = block.icon;
                return (
                  <div key={block.label} className="country-overview__block">
                    <span className="country-overview__block-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <p className="country-overview__block-label">{block.label}</p>
                    <p className="country-overview__block-value">{block.value}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Key Information */}
      <section className="country-facts" aria-label="Key Study Information">
        <Container>
          <SectionHeading
            eyebrow="AT A GLANCE"
            title="Key Information"
            description="Illustrative planning figures below are demo placeholders and vary across institutions and degree tracks."
            tone="dark"
          />

          <div className="country-facts__grid">
            <div className="country-facts__item">
              <p className="country-facts__label">Tuition Range</p>
              <p className="country-facts__tag">Typical / Example Range</p>
              <p className="country-facts__value">{country.tuitionRange}</p>
            </div>

            <div className="country-facts__item">
              <p className="country-facts__label">Living Cost</p>
              <p className="country-facts__tag">Typical / Example Range</p>
              <p className="country-facts__value">{country.livingCost}</p>
            </div>

            <div className="country-facts__item">
              <p className="country-facts__label">Study Levels</p>
              <p className="country-facts__tag">Available Pathways</p>
              <p className="country-facts__value">{country.studyLevels.join(', ')}</p>
            </div>

            <div className="country-facts__item">
              <p className="country-facts__label">Intakes</p>
              <p className="country-facts__tag">Standard Academic Cycles</p>
              <p className="country-facts__value">{country.intakes.join(' · ')}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Admission Requirements & Visa Overview */}
      <section className="country-guidance" aria-label="Admissions and Visa Guidance">
        <Container>
          <div className="country-guidance__grid">
            <div className="country-requirements">
              <SectionHeading
                eyebrow="APPLICATION GUIDANCE"
                title="Admission Requirements"
                tone="dark"
              />

              <div className="country-requirements__list">
                {requirementCategories.map((cat) => (
                  <div key={cat.label} className="country-requirements__item">
                    <h3 className="country-requirements__cat">{cat.label}</h3>
                    <p className="country-requirements__text">{cat.value}</p>
                  </div>
                ))}
              </div>

              <div className="country-notice" role="note">
                <AlertCircle size={18} className="country-notice__icon" aria-hidden="true" />
                <p>
                  Requirements can vary by university and program. Always verify requirements
                  with the institution before applying.
                </p>
              </div>
            </div>

            <aside className="country-visa" aria-label="Visa Overview">
              <p className="country-visa__eyebrow">IMMIGRATION GUIDANCE</p>
              <h2 className="country-visa__title">Visa Overview</h2>
              <p className="country-visa__text">{country.visaOverview}</p>

              <div className="country-visa__notice" role="note">
                <ShieldAlert size={18} className="country-visa__notice-icon" aria-hidden="true" />
                <p>
                  Visa requirements may change. Always check the official immigration authority
                  before applying.
                </p>
              </div>

              <div className="country-visa__action">
                <button
                  type="button"
                  className="country-visa__btn"
                  disabled
                  aria-disabled="true"
                  title="Official immigration authority links will be connected in a future update"
                >
                  <span>Check Official Information</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <p className="country-visa__placeholder-note">
                  Official authority portal links will be verified and connected via backend data.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}

export default CountryInfo;

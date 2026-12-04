import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { STUDY_PATH_OPTIONS } from '../../data/studyPath';
import {
  buildCleanSearchParams,
  encodeCountryQueryValue,
  toFilterSlug,
} from '../../utils/filterUtils';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import './StudyPath.css';

function StudyPath() {
  const navigate = useNavigate();
  const [selection, setSelection] = useState({
    destination: STUDY_PATH_OPTIONS.destinations[0],
    degreeLevel: STUDY_PATH_OPTIONS.degreeLevels[1],
    field: STUDY_PATH_OPTIONS.fields[0],
    intake: STUDY_PATH_OPTIONS.intakes[2],
  });

  const handleChange = (key, value) => {
    setSelection((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const params = buildCleanSearchParams([
      ['country', encodeCountryQueryValue(selection.destination)],
      ['degree', toFilterSlug(selection.degreeLevel)],
      ['field', toFilterSlug(selection.field)],
      ['intake', toFilterSlug(selection.intake)],
    ]);

    navigate(`/programs?${params.toString()}`);
  };

  return (
    <section className="study-path" aria-label="Find Your Study Path">
      <Container>
        <Reveal>
          <div className="study-path__header">
            <SectionHeading
              eyebrow="TAILORED DISCOVERY"
              title="Find the Right Study Path."
              description="Tell us what you are looking for and explore study options that fit your goals."
              tone="light"
            />
          </div>
        </Reveal>

        <Reveal delay={90}>
          <form className="study-path__form" onSubmit={handleSubmit}>
            <div className="study-path__controls">
              <div className="study-path__field">
                <label htmlFor="path-destination" className="study-path__label">
                  Study Destination
                </label>
                <div className="study-path__select-wrap">
                  <select
                    id="path-destination"
                    className="study-path__select"
                    value={selection.destination}
                    onChange={(e) => handleChange('destination', e.target.value)}
                  >
                    {STUDY_PATH_OPTIONS.destinations.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="study-path__chevron" aria-hidden="true" />
                </div>
              </div>

              <div className="study-path__field">
                <label htmlFor="path-degree" className="study-path__label">
                  Degree Level
                </label>
                <div className="study-path__select-wrap">
                  <select
                    id="path-degree"
                    className="study-path__select"
                    value={selection.degreeLevel}
                    onChange={(e) => handleChange('degreeLevel', e.target.value)}
                  >
                    {STUDY_PATH_OPTIONS.degreeLevels.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="study-path__chevron" aria-hidden="true" />
                </div>
              </div>

              <div className="study-path__field">
                <label htmlFor="path-field" className="study-path__label">
                  Field of Study
                </label>
                <div className="study-path__select-wrap">
                  <select
                    id="path-field"
                    className="study-path__select"
                    value={selection.field}
                    onChange={(e) => handleChange('field', e.target.value)}
                  >
                    {STUDY_PATH_OPTIONS.fields.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="study-path__chevron" aria-hidden="true" />
                </div>
              </div>

              <div className="study-path__field">
                <label htmlFor="path-intake" className="study-path__label">
                  Preferred Intake
                </label>
                <div className="study-path__select-wrap">
                  <select
                    id="path-intake"
                    className="study-path__select"
                    value={selection.intake}
                    onChange={(e) => handleChange('intake', e.target.value)}
                  >
                    {STUDY_PATH_OPTIONS.intakes.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="study-path__chevron" aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="study-path__submit-wrap">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                icon={<ArrowRight size={18} />}
                className="study-path__submit"
              >
                Explore Options
              </Button>
            </div>
          </form>
        </Reveal>
      </Container>
    </section>
  );
}

export default StudyPath;

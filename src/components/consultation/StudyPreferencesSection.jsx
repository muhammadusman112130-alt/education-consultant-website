import { Check, ChevronDown } from 'lucide-react';
import { CONSULTATION_OPTIONS } from '../../data/consultation';

function StudyPreferencesSection({
  values,
  errors,
  onChange,
  onToggleMulti,
}) {
  return (
    <fieldset id="section-preferences" className="cons-fieldset">
      <legend className="cons-fieldset__legend">
        <span className="cons-fieldset__num">03</span>
        <span>Study Abroad Preferences</span>
      </legend>

      <div className="cons-field cons-field--full">
        <span className="cons-label" id="cons-dest-group-label">
          Preferred Destination (Select one or more){' '}
          <span className="cons-req" aria-hidden="true">*</span>
        </span>
        <div
          className="cons-check-grid"
          role="group"
          aria-labelledby="cons-dest-group-label"
        >
          {CONSULTATION_OPTIONS.destinations.map((dest) => {
            const checked = values.preferredDestinations.includes(dest);
            return (
              <label
                key={dest}
                className={`cons-check-pill ${
                  checked ? 'cons-check-pill--active' : ''
                }`.trim()}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={checked}
                  onChange={() => onToggleMulti('preferredDestinations', dest)}
                />
                <span className="cons-check-pill__box" aria-hidden="true">
                  {checked && <Check size={13} strokeWidth={2.5} />}
                </span>
                <span>{dest}</span>
              </label>
            );
          })}
        </div>
        {errors.preferredDestinations && (
          <p className="cons-error">{errors.preferredDestinations}</p>
        )}
      </div>

      <div className="cons-grid cons-grid--spaced">
        <div className="cons-field">
          <label htmlFor="cons-pref-degree" className="cons-label">
            Preferred Degree Level <span className="cons-req" aria-hidden="true">*</span>
          </label>
          <div className="cons-select-wrap">
            <select
              id="cons-pref-degree"
              name="preferredDegreeLevel"
              className={`cons-select ${
                errors.preferredDegreeLevel ? 'cons-input--error' : ''
              }`.trim()}
              value={values.preferredDegreeLevel}
              onChange={(e) => onChange('preferredDegreeLevel', e.target.value)}
              aria-invalid={Boolean(errors.preferredDegreeLevel)}
              aria-describedby={
                errors.preferredDegreeLevel ? 'cons-pref-degree-error' : undefined
              }
              required
            >
              <option value="">Select Degree Level</option>
              {CONSULTATION_OPTIONS.preferredDegreeLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="cons-chevron" aria-hidden="true" />
          </div>
          {errors.preferredDegreeLevel && (
            <p id="cons-pref-degree-error" className="cons-error">
              {errors.preferredDegreeLevel}
            </p>
          )}
        </div>

        <div className="cons-field">
          <label htmlFor="cons-pref-field" className="cons-label">
            Preferred Field of Study <span className="cons-req" aria-hidden="true">*</span>
          </label>
          <div className="cons-select-wrap">
            <select
              id="cons-pref-field"
              name="preferredField"
              className={`cons-select ${
                errors.preferredField ? 'cons-input--error' : ''
              }`.trim()}
              value={values.preferredField}
              onChange={(e) => onChange('preferredField', e.target.value)}
              aria-invalid={Boolean(errors.preferredField)}
              aria-describedby={
                errors.preferredField ? 'cons-pref-field-error' : undefined
              }
              required
            >
              <option value="">Select Field of Study</option>
              {CONSULTATION_OPTIONS.preferredFields.map((fld) => (
                <option key={fld} value={fld}>
                  {fld}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="cons-chevron" aria-hidden="true" />
          </div>
          {errors.preferredField && (
            <p id="cons-pref-field-error" className="cons-error">
              {errors.preferredField}
            </p>
          )}
        </div>

        <div className="cons-field cons-field--full">
          <label htmlFor="cons-pref-intake" className="cons-label">
            Preferred Intake{' '}
            <span className="cons-opt">
              (Optional — intake availability varies by university and program)
            </span>
          </label>
          <div className="cons-select-wrap">
            <select
              id="cons-pref-intake"
              name="preferredIntake"
              className="cons-select"
              value={values.preferredIntake}
              onChange={(e) => onChange('preferredIntake', e.target.value)}
            >
              <option value="">Select Preferred Intake</option>
              {CONSULTATION_OPTIONS.intakes.map((intake) => (
                <option key={intake} value={intake}>
                  {intake}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="cons-chevron" aria-hidden="true" />
          </div>
        </div>
      </div>
    </fieldset>
  );
}

export default StudyPreferencesSection;

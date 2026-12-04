import { ChevronDown } from 'lucide-react';
import { CONSULTATION_OPTIONS } from '../../data/consultation';

function AcademicInfoSection({ values, errors, onChange }) {
  return (
    <fieldset id="section-academic" className="cons-fieldset">
      <legend className="cons-fieldset__legend">
        <span className="cons-fieldset__num">02</span>
        <span>Academic Background</span>
      </legend>

      <div className="cons-grid">
        <div className="cons-field">
          <label htmlFor="cons-educationLevel" className="cons-label">
            Highest Education Level <span className="cons-req" aria-hidden="true">*</span>
          </label>
          <div className="cons-select-wrap">
            <select
              id="cons-educationLevel"
              name="educationLevel"
              className={`cons-select ${
                errors.educationLevel ? 'cons-input--error' : ''
              }`.trim()}
              value={values.educationLevel}
              onChange={(e) => onChange('educationLevel', e.target.value)}
              aria-invalid={Boolean(errors.educationLevel)}
              aria-describedby={
                errors.educationLevel ? 'cons-educationLevel-error' : undefined
              }
              required
            >
              <option value="">Select Education Level</option>
              {CONSULTATION_OPTIONS.educationLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="cons-chevron" aria-hidden="true" />
          </div>
          {errors.educationLevel && (
            <p id="cons-educationLevel-error" className="cons-error">
              {errors.educationLevel}
            </p>
          )}
        </div>

        <div className="cons-field">
          <label htmlFor="cons-degree" className="cons-label">
            Current / Completed Degree <span className="cons-req" aria-hidden="true">*</span>
          </label>
          <input
            id="cons-degree"
            name="degree"
            type="text"
            className={`cons-input ${errors.degree ? 'cons-input--error' : ''}`.trim()}
            placeholder="e.g., BSc Computer Science or A-Levels"
            value={values.degree}
            onChange={(e) => onChange('degree', e.target.value)}
            aria-invalid={Boolean(errors.degree)}
            aria-describedby={errors.degree ? 'cons-degree-error' : undefined}
            required
          />
          {errors.degree && (
            <p id="cons-degree-error" className="cons-error">
              {errors.degree}
            </p>
          )}
        </div>

        <div className="cons-field">
          <label htmlFor="cons-fieldOfStudy" className="cons-label">
            Field of Study <span className="cons-req" aria-hidden="true">*</span>
          </label>
          <input
            id="cons-fieldOfStudy"
            name="fieldOfStudy"
            type="text"
            className={`cons-input ${
              errors.fieldOfStudy ? 'cons-input--error' : ''
            }`.trim()}
            placeholder="e.g., Software Engineering, Business"
            value={values.fieldOfStudy}
            onChange={(e) => onChange('fieldOfStudy', e.target.value)}
            aria-invalid={Boolean(errors.fieldOfStudy)}
            aria-describedby={
              errors.fieldOfStudy ? 'cons-fieldOfStudy-error' : undefined
            }
            required
          />
          {errors.fieldOfStudy && (
            <p id="cons-fieldOfStudy-error" className="cons-error">
              {errors.fieldOfStudy}
            </p>
          )}
        </div>

        <div className="cons-field">
          <label htmlFor="cons-graduationYear" className="cons-label">
            Graduation / Expected Year <span className="cons-opt">(Optional)</span>
          </label>
          <input
            id="cons-graduationYear"
            name="graduationYear"
            type="text"
            className="cons-input"
            placeholder="e.g., 2026"
            value={values.graduationYear}
            onChange={(e) => onChange('graduationYear', e.target.value)}
          />
        </div>

        <div className="cons-field cons-field--full">
          <label htmlFor="cons-cgpa" className="cons-label">
            Current CGPA / Percentage <span className="cons-opt">(Optional)</span>
          </label>
          <input
            id="cons-cgpa"
            name="cgpaOrPercentage"
            type="text"
            className="cons-input"
            placeholder="e.g., 3.5 / 4.0 or 82%"
            value={values.cgpaOrPercentage}
            onChange={(e) => onChange('cgpaOrPercentage', e.target.value)}
          />
        </div>
      </div>
    </fieldset>
  );
}

export default AcademicInfoSection;

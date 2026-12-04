import { Check } from 'lucide-react';
import { CONSULTATION_OPTIONS } from '../../data/consultation';

function AssistanceSection({ values, onChange, onToggleMulti }) {
  return (
    <fieldset id="section-consultation" className="cons-fieldset">
      <legend className="cons-fieldset__legend">
        <span className="cons-fieldset__num">05</span>
        <span>What Help Do You Need?</span>
      </legend>

      <div className="cons-field cons-field--full">
        <span className="cons-label" id="cons-help-group-label">
          Select all areas where you would like guidance{' '}
          <span className="cons-opt">(Optional)</span>
        </span>

        <div
          className="cons-check-grid cons-check-grid--wide"
          role="group"
          aria-labelledby="cons-help-group-label"
        >
          {CONSULTATION_OPTIONS.assistanceItems.map((item) => {
            const checked = values.assistanceRequired.includes(item);
            return (
              <label
                key={item}
                className={`cons-check-pill ${
                  checked ? 'cons-check-pill--active' : ''
                }`.trim()}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={checked}
                  onChange={() => onToggleMulti('assistanceRequired', item)}
                />
                <span className="cons-check-pill__box" aria-hidden="true">
                  {checked && <Check size={13} strokeWidth={2.5} />}
                </span>
                <span>{item}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="cons-field cons-field--full cons-field--spaced">
        <label htmlFor="cons-message" className="cons-label">
          Additional Message <span className="cons-opt">(Optional)</span>
        </label>
        <textarea
          id="cons-message"
          name="message"
          rows={4}
          className="cons-textarea"
          placeholder="Tell us anything else about your study plans…"
          value={values.message}
          onChange={(e) => onChange('message', e.target.value)}
        />
      </div>
    </fieldset>
  );
}

export default AssistanceSection;

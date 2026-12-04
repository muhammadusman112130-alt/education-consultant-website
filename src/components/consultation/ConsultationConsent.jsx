import { Check } from 'lucide-react';

function ConsultationConsent({ checked, error, onChange }) {
  return (
    <div className="cons-consent">
      <label
        className={`cons-consent__label ${
          error ? 'cons-consent__label--error' : ''
        }`.trim()}
      >
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={(e) => onChange('consent', e.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'cons-consent-error' : undefined}
        />
        <span className="cons-consent__box" aria-hidden="true">
          {checked && <Check size={14} strokeWidth={2.5} />}
        </span>
        <span className="cons-consent__text">
          I confirm that the information I have provided is accurate to the best
          of my knowledge and may be used to contact me regarding my consultation
          request. <span className="cons-req" aria-hidden="true">*</span>
        </span>
      </label>

      {error && (
        <p id="cons-consent-error" className="cons-error">
          {error}
        </p>
      )}
    </div>
  );
}

export default ConsultationConsent;

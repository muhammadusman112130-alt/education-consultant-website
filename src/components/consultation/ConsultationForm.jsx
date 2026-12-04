import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import {
  FORM_PROGRESS_STEPS,
  INITIAL_CONSULTATION_FORM,
  resolveConsultationPrefill,
  validateConsultationForm,
} from '../../data/consultation';
import PersonalInfoSection from './PersonalInfoSection';
import AcademicInfoSection from './AcademicInfoSection';
import StudyPreferencesSection from './StudyPreferencesSection';
import BudgetSection from './BudgetSection';
import AssistanceSection from './AssistanceSection';
import ConsultationConsent from './ConsultationConsent';
import ConsultationSuccess from './ConsultationSuccess';
import './ConsultationForm.css';

function ConsultationForm() {
  const [searchParams] = useSearchParams();
  const prefill = useMemo(
    () => resolveConsultationPrefill(searchParams),
    [searchParams]
  );

  const [formData, setFormData] = useState(() => ({
    ...INITIAL_CONSULTATION_FORM,
    preferredDestinations: prefill.preferredDestinations,
    preferredDegreeLevel: prefill.preferredDegreeLevel,
    preferredField: prefill.preferredField,
  }));

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }

    if (status === 'success') {
      setStatus('idle');
    }
  };

  const handleToggleMulti = (field, option) => {
    setFormData((prev) => {
      const current = prev[field];
      const next = current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option];
      return { ...prev, [field]: next };
    });

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }

    if (status === 'success') {
      setStatus('idle');
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_CONSULTATION_FORM);
    setErrors({});
    setStatus('idle');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateConsultationForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    timerRef.current = setTimeout(() => {
      setStatus('success');
      setFormData(INITIAL_CONSULTATION_FORM);
    }, 450);
  };

  const activeStage = useMemo(() => {
    if (
      formData.assistanceRequired.length > 0 ||
      formData.budget ||
      formData.consent
    ) {
      return 3;
    }
    if (
      formData.preferredDestinations.length > 0 ||
      formData.preferredDegreeLevel ||
      formData.preferredField
    ) {
      return 2;
    }
    if (
      formData.educationLevel ||
      formData.degree ||
      formData.fieldOfStudy
    ) {
      return 1;
    }
    return 0;
  }, [formData]);

  const submitLabel =
    status === 'submitting'
      ? 'Submitting…'
      : status === 'success'
        ? 'Request Submitted'
        : 'Submit Consultation Request';

  return (
    <div className="cons-form-card">
      {/* Visual Progress Bar */}
      <nav className="cons-progress" aria-label="Form sections">
        {FORM_PROGRESS_STEPS.map((step, idx) => (
          <a
            key={step.id}
            href={`#${step.id}`}
            className={`cons-progress__step ${
              idx <= activeStage ? 'cons-progress__step--active' : ''
            }`.trim()}
          >
            <span className="cons-progress__num">{step.number}</span>
            <span className="cons-progress__label">{step.label}</span>
          </a>
        ))}
      </nav>

      {prefill.contextNotes.length > 0 && (
        <div className="cons-prefill-banner" role="note">
          <Info size={16} className="cons-prefill-banner__icon" aria-hidden="true" />
          <p>
            Pre-selected from your browsing:{' '}
            <strong>{prefill.contextNotes.join(' · ')}</strong>
          </p>
        </div>
      )}

      {status === 'success' && <ConsultationSuccess onReset={handleReset} />}

      <form className="cons-form" onSubmit={handleSubmit} noValidate>
        <PersonalInfoSection
          values={formData}
          errors={errors}
          onChange={handleFieldChange}
        />

        <AcademicInfoSection
          values={formData}
          errors={errors}
          onChange={handleFieldChange}
        />

        <StudyPreferencesSection
          values={formData}
          errors={errors}
          onChange={handleFieldChange}
          onToggleMulti={handleToggleMulti}
        />

        <BudgetSection values={formData} onChange={handleFieldChange} />

        <AssistanceSection
          values={formData}
          onChange={handleFieldChange}
          onToggleMulti={handleToggleMulti}
        />

        <ConsultationConsent
          checked={formData.consent}
          error={errors.consent}
          onChange={handleFieldChange}
        />

        {Object.keys(errors).length > 0 && (
          <p className="cons-summary-error" role="alert">
            Please review the highlighted fields above before submitting.
          </p>
        )}

        <div className="cons-submit-row">
          <button
            type="submit"
            className={`cons-submit-btn ${
              status === 'success' ? 'cons-submit-btn--submitted' : ''
            }`.trim()}
            disabled={status === 'submitting'}
          >
            <span>{submitLabel}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}

export default ConsultationForm;

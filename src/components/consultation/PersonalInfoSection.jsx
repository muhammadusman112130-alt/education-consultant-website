function PersonalInfoSection({ values, errors, onChange }) {
  return (
    <fieldset id="section-personal" className="cons-fieldset">
      <legend className="cons-fieldset__legend">
        <span className="cons-fieldset__num">01</span>
        <span>Personal Information</span>
      </legend>

      <div className="cons-grid">
        <div className="cons-field">
          <label htmlFor="cons-fullName" className="cons-label">
            Full Name <span className="cons-req" aria-hidden="true">*</span>
          </label>
          <input
            id="cons-fullName"
            name="fullName"
            type="text"
            className={`cons-input ${errors.fullName ? 'cons-input--error' : ''}`.trim()}
            placeholder="Enter your full name"
            value={values.fullName}
            onChange={(e) => onChange('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'cons-fullName-error' : undefined}
            required
          />
          {errors.fullName && (
            <p id="cons-fullName-error" className="cons-error">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="cons-field">
          <label htmlFor="cons-email" className="cons-label">
            Email Address <span className="cons-req" aria-hidden="true">*</span>
          </label>
          <input
            id="cons-email"
            name="email"
            type="email"
            className={`cons-input ${errors.email ? 'cons-input--error' : ''}`.trim()}
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => onChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'cons-email-error' : undefined}
            required
          />
          {errors.email && (
            <p id="cons-email-error" className="cons-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="cons-field">
          <label htmlFor="cons-phone" className="cons-label">
            Phone / WhatsApp Number <span className="cons-req" aria-hidden="true">*</span>
          </label>
          <input
            id="cons-phone"
            name="phone"
            type="tel"
            className={`cons-input ${errors.phone ? 'cons-input--error' : ''}`.trim()}
            placeholder="Include country code"
            value={values.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'cons-phone-error' : undefined}
            required
          />
          {errors.phone && (
            <p id="cons-phone-error" className="cons-error">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="cons-field">
          <label htmlFor="cons-city" className="cons-label">
            Current City <span className="cons-opt">(Optional)</span>
          </label>
          <input
            id="cons-city"
            name="city"
            type="text"
            className="cons-input"
            placeholder="Your current city"
            value={values.city}
            onChange={(e) => onChange('city', e.target.value)}
          />
        </div>
      </div>
    </fieldset>
  );
}

export default PersonalInfoSection;

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, MapPin, Send } from 'lucide-react';
import studyImg from '../../assets/blog-guide.jpg';
import {
  CONTACT_DESTINATIONS,
  INITIAL_CONTACT_FORM,
  validateContactForm,
} from '../../data/contact';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './ContactForm.css';

function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_CONTACT_FORM);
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

  const handleChange = (field, value) => {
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

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    timerRef.current = setTimeout(() => {
      setStatus('success');
      setFormData(INITIAL_CONTACT_FORM);
    }, 450);
  };

  const buttonText =
    status === 'submitting'
      ? 'Sending…'
      : status === 'success'
        ? 'Message Sent'
        : 'Send Message';

  return (
    <section className="contact-main" aria-label="Send a Message">
      <Container>
        <div className="contact-main__grid">
          <div className="contact-form-wrap">
            <SectionHeading
              eyebrow="SEND A MESSAGE"
              title="Write to Our Team"
              description="Fill in the fields below for general inquiries. Required fields are marked with an asterisk (*)."
              tone="dark"
            />

            {status === 'success' && (
              <div className="contact-success" role="status" aria-live="polite">
                <CheckCircle2
                  size={22}
                  className="contact-success__icon"
                  aria-hidden="true"
                />
                <div>
                  <p className="contact-success__title">
                    Thank you for contacting us. Your message has been received.
                  </p>
                  <p className="contact-success__note">
                    This is currently a frontend demo. Messages will be connected to
                    the backend in the next development phase.
                  </p>
                </div>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="contact-fullName" className="contact-form__label">
                    Full Name <span className="contact-form__req" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    className={`contact-form__input ${
                      errors.fullName ? 'contact-form__input--error' : ''
                    }`.trim()}
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'contact-fullName-error' : undefined}
                    required
                  />
                  {errors.fullName && (
                    <p id="contact-fullName-error" className="contact-form__error">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-email" className="contact-form__label">
                    Email Address <span className="contact-form__req" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className={`contact-form__input ${
                      errors.email ? 'contact-form__input--error' : ''
                    }`.trim()}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    required
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="contact-form__error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="contact-phone" className="contact-form__label">
                    Phone Number <span className="contact-form__opt">(Optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    className="contact-form__input"
                    placeholder="Optional phone number"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-destination" className="contact-form__label">
                    Preferred Destination
                  </label>
                  <div className="contact-form__select-wrap">
                    <select
                      id="contact-destination"
                      name="destination"
                      className="contact-form__select"
                      value={formData.destination}
                      onChange={(e) => handleChange('destination', e.target.value)}
                    >
                      <option value="">Select Destination</option>
                      {CONTACT_DESTINATIONS.map((dest) => (
                        <option key={dest} value={dest}>
                          {dest}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="contact-form__chevron"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-subject" className="contact-form__label">
                  Subject <span className="contact-form__req" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className={`contact-form__input ${
                    errors.subject ? 'contact-form__input--error' : ''
                  }`.trim()}
                  placeholder="What is your inquiry about?"
                  value={formData.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  required
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="contact-form__error">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-message" className="contact-form__label">
                  Message <span className="contact-form__req" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  className={`contact-form__textarea ${
                    errors.message ? 'contact-form__input--error' : ''
                  }`.trim()}
                  placeholder="Share your questions, target destinations, or academic interests..."
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  required
                />
                {errors.message && (
                  <p id="contact-message-error" className="contact-form__error">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="contact-form__submit-wrap">
                <button
                  type="submit"
                  className={`contact-form__submit ${
                    status === 'success' ? 'contact-form__submit--sent' : ''
                  }`.trim()}
                  disabled={status === 'submitting'}
                >
                  <Send size={16} aria-hidden="true" />
                  <span>{buttonText}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Visual Section & Location Placeholder */}
          <aside className="contact-visual" aria-label="Your Questions Matter and Office Location">
            <div className="contact-visual__card">
              <div className="contact-visual__media">
                <img
                  src={studyImg}
                  alt="Student reviewing study abroad destinations and university notes"
                  className="contact-visual__image"
                  loading="lazy"
                />
              </div>

              <div className="contact-visual__body">
                <p className="contact-visual__eyebrow">CONVERSATION FIRST</p>
                <h3 className="contact-visual__title">Your Questions Matter.</h3>
                <p className="contact-visual__text">
                  Choosing where and what to study is an important decision. Start
                  with a conversation and explore your options.
                </p>
              </div>
            </div>

            <div className="contact-map-placeholder" aria-label="Office Location Placeholder">
              <span className="contact-map-placeholder__icon" aria-hidden="true">
                <MapPin size={22} />
              </span>
              <p className="contact-map-placeholder__title">Office Location</p>
              <p className="contact-map-placeholder__text">
                Office location will be added here.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

export default ContactForm;

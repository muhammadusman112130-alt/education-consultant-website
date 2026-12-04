import { useState } from 'react';
import { ArrowRight, ChevronDown, ShieldCheck } from 'lucide-react';
import { ABOUT_FAQ_PREVIEW, ABOUT_TRUST_POINTS } from '../../data/about';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import './TrustSection.css';

function TrustSection() {
  const [openId, setOpenId] = useState(ABOUT_FAQ_PREVIEW[0].id);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="about-trust-faq" aria-label="Trust, Transparency, and FAQ Preview">
      <Container>
        <div className="about-trust-faq__grid">
          {/* Trust & Transparency */}
          <div className="about-trust-box">
            <span className="about-trust-box__icon" aria-hidden="true">
              <ShieldCheck size={22} />
            </span>
            <p className="about-trust-box__eyebrow">TRUST &amp; TRANSPARENCY</p>
            <h2 className="about-trust-box__title">Information You Can Verify.</h2>
            <p className="about-trust-box__lead">
              Clear guidance starts with honesty about what changes over time. We
              encourage every student to confirm current details directly before
              making final decisions:
            </p>

            <ul className="about-trust-box__list">
              {ABOUT_TRUST_POINTS.map((point) => (
                <li key={point} className="about-trust-box__item">
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* FAQ Preview */}
          <div className="about-faq-preview">
            <div className="about-faq-preview__header">
              <SectionHeading
                eyebrow="FAQ PREVIEW"
                title="Common Questions"
                tone="dark"
              />
            </div>

            <div className="about-faq-preview__list">
              {ABOUT_FAQ_PREVIEW.map((faq) => {
                const isOpen = openId === faq.id;
                const panelId = `about-faq-panel-${faq.id}`;
                const triggerId = `about-faq-trigger-${faq.id}`;

                return (
                  <div
                    key={faq.id}
                    className={`about-faq-item ${
                      isOpen ? 'about-faq-item--open' : ''
                    }`.trim()}
                  >
                    <h3 className="about-faq-item__heading">
                      <button
                        id={triggerId}
                        type="button"
                        className="about-faq-item__trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(faq.id)}
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          size={18}
                          className={`about-faq-item__chevron ${
                            isOpen ? 'about-faq-item__chevron--open' : ''
                          }`.trim()}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="about-faq-item__panel"
                      hidden={!isOpen}
                    >
                      <p className="about-faq-item__answer">{faq.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="about-faq-preview__footer">
              <Button
                to="/faq"
                variant="outline-dark"
                size="md"
                icon={<ArrowRight size={16} />}
              >
                View All FAQs
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default TrustSection;

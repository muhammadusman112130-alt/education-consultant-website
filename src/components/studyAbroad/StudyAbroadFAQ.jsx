import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { STUDY_ABROAD_FAQS } from '../../data/studyAbroad';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './StudyAbroadFAQ.css';

function StudyAbroadFAQ() {
  const [openId, setOpenId] = useState(STUDY_ABROAD_FAQS[0].id);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="sa-faq" aria-label="Frequently Asked Questions">
      <Container>
        <div className="sa-faq__layout">
          <div className="sa-faq__intro">
            <SectionHeading
              eyebrow="COMMON QUESTIONS"
              title="Frequently Asked Questions"
              description="General guidance on planning your application. Always verify specific institution and official immigration rules."
              tone="dark"
            />
          </div>

          <div className="sa-faq__list">
            {STUDY_ABROAD_FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `sa-faq-panel-${faq.id}`;
              const triggerId = `sa-faq-trigger-${faq.id}`;

              return (
                <div
                  key={faq.id}
                  className={`sa-faq-item ${isOpen ? 'sa-faq-item--open' : ''}`.trim()}
                >
                  <h3 className="sa-faq-item__heading">
                    <button
                      id={triggerId}
                      type="button"
                      className="sa-faq-item__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(faq.id)}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={18}
                        className={`sa-faq-item__chevron ${
                          isOpen ? 'sa-faq-item__chevron--open' : ''
                        }`.trim()}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="sa-faq-item__panel"
                    hidden={!isOpen}
                  >
                    <p className="sa-faq-item__answer">{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default StudyAbroadFAQ;

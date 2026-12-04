import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { JOURNEY_ACCORDION_ITEMS } from '../../data/studyAbroad';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './JourneyAccordion.css';

function JourneyAccordion() {
  const [openId, setOpenId] = useState(JOURNEY_ACCORDION_ITEMS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="sa-journey-acc" aria-label="Know What Comes Next">
      <Container>
        <div className="sa-journey-acc__header">
          <SectionHeading
            eyebrow="STAGE DETAILS"
            title="Know What Comes Next"
            description="Open each topic below for practical context on what happens at every milestone."
            tone="dark"
          />
        </div>

        <div className="sa-journey-acc__grid">
          {JOURNEY_ACCORDION_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `journey-panel-${item.id}`;
            const triggerId = `journey-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                className={`sa-acc-card ${isOpen ? 'sa-acc-card--open' : ''}`.trim()}
              >
                <h3 className="sa-acc-card__heading">
                  <button
                    id={triggerId}
                    type="button"
                    className="sa-acc-card__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span className="sa-acc-card__title-wrap">
                      <span className="sa-acc-card__num">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="sa-acc-card__title">{item.title}</span>
                    </span>
                    <ChevronDown
                      size={18}
                      className={`sa-acc-card__chevron ${
                        isOpen ? 'sa-acc-card__chevron--open' : ''
                      }`.trim()}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`sa-acc-card__panel ${
                    isOpen ? 'sa-acc-card__panel--open' : ''
                  }`.trim()}
                  hidden={!isOpen}
                >
                  <p className="sa-acc-card__content">{item.content}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default JourneyAccordion;

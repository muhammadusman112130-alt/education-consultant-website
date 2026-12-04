import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import './FAQItem.css';

function FAQItem({ faq, isOpen, onToggle, idPrefix = 'faq' }) {
  const triggerId = `${idPrefix}-trigger-${faq.id}`;
  const panelId = `${idPrefix}-panel-${faq.id}`;

  return (
    <div className={`faq-item ${isOpen ? 'faq-item--open' : ''}`.trim()}>
      <h3 className="faq-item__heading">
        <button
          id={triggerId}
          type="button"
          className="faq-item__trigger"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(faq.id)}
        >
          <span className="faq-item__question-wrap">
            <span className="faq-item__category">{faq.category}</span>
            <span className="faq-item__question">{faq.question}</span>
          </span>

          <span className="faq-item__icon" aria-hidden="true">
            {isOpen ? <Minus size={18} /> : <Plus size={18} />}
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className={`faq-item__panel ${isOpen ? 'faq-item__panel--open' : ''}`.trim()}
        hidden={!isOpen}
      >
        <p className="faq-item__answer">{faq.answer}</p>
        {faq.link && (
          <Link to={faq.link.to} className="faq-item__link">
            <span>{faq.link.label}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}

export default FAQItem;

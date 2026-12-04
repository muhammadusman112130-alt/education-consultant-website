import SectionHeading from '../SectionHeading/SectionHeading';
import FAQItem from './FAQItem';
import './PopularFAQs.css';

function PopularFAQs({ faqs, openIds, onToggle }) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="popular-faqs" aria-label="Popular Questions">
      <div className="popular-faqs__header">
        <SectionHeading
          eyebrow="MOST ASKED"
          title="Popular Questions"
          tone="dark"
        />
      </div>

      <div className="popular-faqs__list">
        {faqs.map((faq) => (
          <FAQItem
            key={faq.id}
            faq={faq}
            isOpen={openIds.includes(faq.id)}
            onToggle={onToggle}
            idPrefix="popular"
          />
        ))}
      </div>
    </section>
  );
}

export default PopularFAQs;

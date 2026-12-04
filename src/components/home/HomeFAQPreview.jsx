import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FAQS_DATA, getPopularFAQs } from '../../data/faqs';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import Button from '../Button/Button';
import Reveal from '../Reveal/Reveal';
import FAQItem from '../faq/FAQItem';
import './HomeFAQPreview.css';

function HomeFAQPreview() {
  const previewFaqs = getPopularFAQs(FAQS_DATA).slice(0, 3);
  const [openIds, setOpenIds] = useState([previewFaqs[0]?.id].filter(Boolean));

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="home-faq-preview" aria-label="Questions Before You Begin">
      <Container>
        <div className="home-faq-preview__grid">
          <Reveal className="home-faq-preview__intro">
            <SectionHeading
              eyebrow="FREQUENTLY ASKED QUESTIONS"
              title="Questions Before You Begin?"
              description="Quick answers to common questions about planning your studies abroad, scholarships, and getting guidance."
              tone="dark"
            />
            <div className="home-faq-preview__action">
              <Button
                to="/faq"
                variant="outline-dark"
                size="md"
                icon={<ArrowRight size={16} />}
              >
                View All FAQs
              </Button>
            </div>
          </Reveal>

          <Reveal delay={80} className="home-faq-preview__list">
            {previewFaqs.map((faq) => (
              <FAQItem
                key={faq.id}
                faq={faq}
                isOpen={openIds.includes(faq.id)}
                onToggle={toggleItem}
                idPrefix="home-preview"
              />
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export default HomeFAQPreview;

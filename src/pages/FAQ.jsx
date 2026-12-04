import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, SearchX } from 'lucide-react';
import { FAQS_DATA, filterFAQs, getPopularFAQs } from '../data/faqs';
import Container from '../components/Container/Container';
import Button from '../components/Button/Button';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import FAQSearch from '../components/faq/FAQSearch';
import FAQCategories from '../components/faq/FAQCategories';
import PopularFAQs from '../components/faq/PopularFAQs';
import FAQItem from '../components/faq/FAQItem';
import FAQCTA from '../components/faq/FAQCTA';
import './FAQ.css';

function FAQ() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [openIds, setOpenIds] = useState([FAQS_DATA[0].id]);

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleClear = () => {
    setSearch('');
    setCategory('All');
  };

  const isDefaultView = !search.trim() && category === 'All';

  const popularFaqs = useMemo(() => getPopularFAQs(FAQS_DATA).slice(0, 6), []);

  const filteredFaqs = useMemo(() => {
    return filterFAQs(FAQS_DATA, { search, category });
  }, [search, category]);

  const countLabel =
    filteredFaqs.length === 1
      ? '1 Question'
      : `${filteredFaqs.length} Questions`;

  return (
    <div className="faq-page">
      <section className="faq-hero" aria-label="FAQ Header">
        <Container>
          <nav className="faq-hero__breadcrumb" aria-label="Breadcrumb">
            <ol className="faq-hero__breadcrumb-list">
              <li>
                <Link to="/" className="faq-hero__breadcrumb-link">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="faq-hero__breadcrumb-sep">
                <ChevronRight size={14} />
              </li>
              <li className="faq-hero__breadcrumb-current" aria-current="page">
                FAQ
              </li>
            </ol>
          </nav>

          <div className="faq-hero__content">
            <p className="faq-hero__eyebrow">QUESTIONS &amp; ANSWERS</p>
            <h1 className="faq-hero__title">
              Find Answers Before You Take the{' '}
              <span className="faq-hero__accent">Next Step.</span>
            </h1>
            <p className="faq-hero__lead">
              Explore answers to common questions about studying abroad,
              universities, programs, scholarships, applications, and getting
              guidance.
            </p>

            <div className="faq-hero__search">
              <FAQSearch
                value={search}
                onChange={setSearch}
                onClear={() => setSearch('')}
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="faq-main" aria-label="Frequently Asked Questions">
        <Container>
          <div className="faq-controls">
            <FAQCategories
              selectedCategory={category}
              onCategoryChange={setCategory}
            />
          </div>

          {isDefaultView && (
            <PopularFAQs
              faqs={popularFaqs}
              openIds={openIds}
              onToggle={toggleItem}
            />
          )}

          <div className="faq-results-header">
            <SectionHeading
              eyebrow={category === 'All' ? 'ALL TOPICS' : category.toUpperCase()}
              title={
                category === 'All'
                  ? 'All Questions'
                  : `${category} Questions`
              }
              tone="dark"
            />
            <div className="faq-results-meta">
              <p className="faq-results-count" aria-live="polite">
                {countLabel}
              </p>
              {!isDefaultView && (
                <button
                  type="button"
                  className="faq-results-clear"
                  onClick={handleClear}
                >
                  Clear Search
                </button>
              )}
            </div>
          </div>

          {filteredFaqs.length > 0 ? (
            <div className="faq-list">
              {filteredFaqs.map((faq) => (
                <FAQItem
                  key={faq.id}
                  faq={faq}
                  isOpen={openIds.includes(faq.id)}
                  onToggle={toggleItem}
                  idPrefix="main"
                />
              ))}
            </div>
          ) : (
            <div className="faq-empty" role="status">
              <div className="faq-empty__icon" aria-hidden="true">
                <SearchX size={28} strokeWidth={1.6} />
              </div>
              <h3 className="faq-empty__title">
                No answers found for your search.
              </h3>
              <p className="faq-empty__text">
                Try another search term or explore a different category.
              </p>
              <Button variant="primary" size="md" onClick={handleClear}>
                Clear Search
              </Button>
            </div>
          )}
        </Container>
      </section>

      <FAQCTA />
    </div>
  );
}

export default FAQ;

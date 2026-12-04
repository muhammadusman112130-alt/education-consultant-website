import { ChevronDown } from 'lucide-react';
import { FAQ_CATEGORIES } from '../../data/faqs';
import './FAQCategories.css';

function FAQCategories({ selectedCategory, onCategoryChange }) {
  return (
    <div className="faq-categories">
      <div
        className="faq-categories__pills"
        role="group"
        aria-label="Filter questions by category"
      >
        {FAQ_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`faq-categories__pill ${
              selectedCategory === category ? 'faq-categories__pill--active' : ''
            }`.trim()}
            aria-pressed={selectedCategory === category}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="faq-categories__mobile">
        <label htmlFor="faq-category-select" className="faq-categories__mobile-label">
          Category
        </label>
        <div className="faq-categories__select-wrap">
          <select
            id="faq-category-select"
            className="faq-categories__select"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            {FAQ_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <ChevronDown size={16} className="faq-categories__chevron" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export default FAQCategories;

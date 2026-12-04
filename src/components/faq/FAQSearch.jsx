import { Search, X } from 'lucide-react';
import './FAQSearch.css';

function FAQSearch({ value, onChange, onClear }) {
  return (
    <div className="faq-search">
      <label htmlFor="faq-search-input" className="sr-only">
        Search frequently asked questions
      </label>
      <Search size={18} className="faq-search__icon" aria-hidden="true" />
      <input
        id="faq-search-input"
        type="search"
        className="faq-search__input"
        placeholder="Search your question…"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
      {value && (
        <button
          type="button"
          className="faq-search__clear"
          onClick={onClear}
          aria-label="Clear question search"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default FAQSearch;

import { Search, X } from 'lucide-react';
import './ScholarshipSearch.css';

function ScholarshipSearch({ value, onChange, onClear }) {
  return (
    <div className="sch-search">
      <label htmlFor="scholarship-search-input" className="sr-only">
        Search scholarships by name, university, country, or field of study
      </label>
      <Search size={18} className="sch-search__icon" aria-hidden="true" />
      <input
        id="scholarship-search-input"
        type="search"
        className="sch-search__input"
        placeholder="Search scholarships, universities, countries or fields..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
      {value && (
        <button
          type="button"
          className="sch-search__clear"
          onClick={onClear}
          aria-label="Clear scholarship search"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default ScholarshipSearch;

import { Search, X } from 'lucide-react';
import './UniversitySearch.css';

function UniversitySearch({ value, onChange, onClear }) {
  return (
    <div className="uni-search">
      <label htmlFor="university-search-input" className="sr-only">
        Search universities by name, city, country, or field
      </label>
      <Search size={18} className="uni-search__icon" aria-hidden="true" />
      <input
        id="university-search-input"
        type="search"
        className="uni-search__input"
        placeholder="Search universities..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
      {value && (
        <button
          type="button"
          className="uni-search__clear"
          onClick={onClear}
          aria-label="Clear university search"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default UniversitySearch;

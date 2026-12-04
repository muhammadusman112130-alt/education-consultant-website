import { Search, X } from 'lucide-react';
import './CountrySearch.css';

function CountrySearch({ value, onChange, onClear }) {
  return (
    <div className="country-search">
      <label htmlFor="country-search-input" className="sr-only">
        Search a country
      </label>
      <Search size={18} className="country-search__icon" aria-hidden="true" />
      <input
        id="country-search-input"
        type="search"
        className="country-search__input"
        placeholder="Search a country..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
      {value && (
        <button
          type="button"
          className="country-search__clear"
          onClick={onClear}
          aria-label="Clear search"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default CountrySearch;

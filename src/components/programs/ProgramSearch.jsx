import { Search, X } from 'lucide-react';
import './ProgramSearch.css';

function ProgramSearch({ value, onChange, onClear }) {
  return (
    <div className="prog-search">
      <label htmlFor="program-search-input" className="sr-only">
        Search programs, subjects, or universities
      </label>
      <Search size={18} className="prog-search__icon" aria-hidden="true" />
      <input
        id="program-search-input"
        type="search"
        className="prog-search__input"
        placeholder="Search programs, subjects or universities..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
      {value && (
        <button
          type="button"
          className="prog-search__clear"
          onClick={onClear}
          aria-label="Clear program search"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default ProgramSearch;

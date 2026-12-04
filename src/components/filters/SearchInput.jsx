import { Search, X } from 'lucide-react';
import './SearchInput.css';

function SearchInput({
  id = 'shared-search-input',
  label = 'Search',
  placeholder = 'Search...',
  value,
  onChange,
  onClear,
  clearLabel = 'Clear search',
  className = '',
}) {
  return (
    <div className={`shared-search ${className}`.trim()}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search size={18} className="shared-search__icon" aria-hidden="true" />
      <input
        id={id}
        type="search"
        className="shared-search__input"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
      {value && (
        <button
          type="button"
          className="shared-search__clear"
          onClick={onClear}
          aria-label={clearLabel}
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default SearchInput;

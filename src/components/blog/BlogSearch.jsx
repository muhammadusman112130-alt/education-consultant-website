import { Search, X } from 'lucide-react';
import './BlogSearch.css';

function BlogSearch({ value, onChange, onClear }) {
  return (
    <div className="blog-search">
      <label htmlFor="blog-search-input" className="sr-only">
        Search study guides by title, category, description, or tag
      </label>
      <Search size={18} className="blog-search__icon" aria-hidden="true" />
      <input
        id="blog-search-input"
        type="search"
        className="blog-search__input"
        placeholder="Search guides, topics, or tags..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
      {value && (
        <button
          type="button"
          className="blog-search__clear"
          onClick={onClear}
          aria-label="Clear article search"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default BlogSearch;

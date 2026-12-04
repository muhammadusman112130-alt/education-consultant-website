import { ChevronDown } from 'lucide-react';
import { BLOG_CATEGORIES } from '../../data/blogs';
import './BlogFilters.css';

function BlogFilters({ selectedCategory, onCategoryChange }) {
  return (
    <div className="blog-filters">
      <div className="blog-filters__pills" role="group" aria-label="Filter articles by category">
        {BLOG_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`blog-filters__pill ${
              selectedCategory === category ? 'blog-filters__pill--active' : ''
            }`}
            aria-pressed={selectedCategory === category}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="blog-filters__mobile">
        <label htmlFor="blog-category-select" className="blog-filters__mobile-label">
          Category
        </label>
        <div className="blog-filters__select-wrap">
          <select
            id="blog-category-select"
            className="blog-filters__select"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            {BLOG_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <ChevronDown size={16} className="blog-filters__chevron" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export default BlogFilters;

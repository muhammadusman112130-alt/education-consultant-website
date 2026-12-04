import { useState } from 'react';
import {
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { UNIVERSITY_FILTER_OPTIONS } from '../../data/universities';
import './UniversityFilters.css';

function UniversityFilters({
  filters,
  onFilterChange,
  onClearAll,
  activeFilterCount,
  hasActiveControls,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="uni-filters">
      <div className="uni-filters__mobile-bar">
        <button
          type="button"
          className="uni-filters__toggle"
          aria-expanded={mobileOpen}
          aria-controls="uni-filters-panel"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span className="uni-filters__toggle-left">
            <SlidersHorizontal size={16} aria-hidden="true" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="uni-filters__badge">{activeFilterCount}</span>
            )}
          </span>
          {mobileOpen ? (
            <ChevronUp size={18} aria-hidden="true" />
          ) : (
            <ChevronDown size={18} aria-hidden="true" />
          )}
        </button>

        {hasActiveControls && (
          <button
            type="button"
            className="uni-filters__clear-mobile"
            onClick={onClearAll}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>

      <div
        id="uni-filters-panel"
        className={`uni-filters__panel ${mobileOpen ? 'uni-filters__panel--open' : ''}`}
      >
        <div className="uni-filters__grid">
          <div className="uni-filters__field">
            <label htmlFor="filter-uni-country" className="uni-filters__label">
              Country
            </label>
            <div className="uni-filters__select-wrap">
              <select
                id="filter-uni-country"
                className="uni-filters__select"
                value={filters.country}
                onChange={(e) => onFilterChange('country', e.target.value)}
              >
                {UNIVERSITY_FILTER_OPTIONS.countries.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="uni-filters__chevron" aria-hidden="true" />
            </div>
          </div>

          <div className="uni-filters__field">
            <label htmlFor="filter-uni-level" className="uni-filters__label">
              Study Level
            </label>
            <div className="uni-filters__select-wrap">
              <select
                id="filter-uni-level"
                className="uni-filters__select"
                value={filters.studyLevel}
                onChange={(e) => onFilterChange('studyLevel', e.target.value)}
              >
                {UNIVERSITY_FILTER_OPTIONS.studyLevels.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="uni-filters__chevron" aria-hidden="true" />
            </div>
          </div>

          <div className="uni-filters__field">
            <label htmlFor="filter-uni-field" className="uni-filters__label">
              Field
            </label>
            <div className="uni-filters__select-wrap">
              <select
                id="filter-uni-field"
                className="uni-filters__select"
                value={filters.field}
                onChange={(e) => onFilterChange('field', e.target.value)}
              >
                {UNIVERSITY_FILTER_OPTIONS.fields.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="uni-filters__chevron" aria-hidden="true" />
            </div>
          </div>

          <div className="uni-filters__field">
            <label htmlFor="filter-uni-city" className="uni-filters__label">
              City
            </label>
            <div className="uni-filters__select-wrap">
              <select
                id="filter-uni-city"
                className="uni-filters__select"
                value={filters.city}
                onChange={(e) => onFilterChange('city', e.target.value)}
              >
                {UNIVERSITY_FILTER_OPTIONS.cities.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="uni-filters__chevron" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="uni-filters__actions">
          <button
            type="button"
            className="uni-filters__clear"
            onClick={onClearAll}
            disabled={!hasActiveControls}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Clear Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default UniversityFilters;

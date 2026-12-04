import { useState } from 'react';
import { SlidersHorizontal, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { COUNTRY_FILTER_OPTIONS } from '../../data/countries';
import './CountryFilters.css';

function CountryFilters({ filters, onFilterChange, onReset, activeFilterCount }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="country-filters">
      <div className="country-filters__mobile-bar">
        <button
          type="button"
          className="country-filters__toggle"
          aria-expanded={mobileOpen}
          aria-controls="country-filters-panel"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span className="country-filters__toggle-left">
            <SlidersHorizontal size={16} aria-hidden="true" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="country-filters__badge">{activeFilterCount}</span>
            )}
          </span>
          {mobileOpen ? (
            <ChevronUp size={18} aria-hidden="true" />
          ) : (
            <ChevronDown size={18} aria-hidden="true" />
          )}
        </button>

        {activeFilterCount > 0 && (
          <button
            type="button"
            className="country-filters__reset-mobile"
            onClick={onReset}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div
        id="country-filters-panel"
        className={`country-filters__panel ${mobileOpen ? 'country-filters__panel--open' : ''}`}
      >
        <div className="country-filters__group">
          <span className="country-filters__label" id="filter-region-label">
            Region
          </span>
          <div className="country-filters__pills" role="group" aria-labelledby="filter-region-label">
            {COUNTRY_FILTER_OPTIONS.regions.map((region) => (
              <button
                key={region}
                type="button"
                className={`country-filters__pill ${
                  filters.region === region ? 'country-filters__pill--active' : ''
                }`}
                aria-pressed={filters.region === region}
                onClick={() => onFilterChange('region', region)}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        <div className="country-filters__group">
          <span className="country-filters__label" id="filter-level-label">
            Study Level
          </span>
          <div className="country-filters__pills" role="group" aria-labelledby="filter-level-label">
            {COUNTRY_FILTER_OPTIONS.studyLevels.map((level) => (
              <button
                key={level}
                type="button"
                className={`country-filters__pill ${
                  filters.studyLevel === level ? 'country-filters__pill--active' : ''
                }`}
                aria-pressed={filters.studyLevel === level}
                onClick={() => onFilterChange('studyLevel', level)}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="country-filters__group">
          <span className="country-filters__label" id="filter-popularity-label">
            Destination Type
          </span>
          <div
            className="country-filters__pills"
            role="group"
            aria-labelledby="filter-popularity-label"
          >
            {COUNTRY_FILTER_OPTIONS.popularity.map((option) => (
              <button
                key={option}
                type="button"
                className={`country-filters__pill ${
                  filters.popularity === option ? 'country-filters__pill--active' : ''
                }`}
                aria-pressed={filters.popularity === option}
                onClick={() => onFilterChange('popularity', option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CountryFilters;

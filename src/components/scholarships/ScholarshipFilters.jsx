import { useState } from 'react';
import {
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { SCHOLARSHIP_FILTER_OPTIONS } from '../../data/scholarships';
import './ScholarshipFilters.css';

function ScholarshipFilters({
  filters,
  onFilterChange,
  onClearAll,
  activeFilterCount,
  hasActiveControls,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const filterSelects = [
    {
      id: 'filter-sch-country',
      key: 'country',
      label: 'Country',
      options: SCHOLARSHIP_FILTER_OPTIONS.countries,
    },
    {
      id: 'filter-sch-level',
      key: 'degreeLevel',
      label: 'Degree Level',
      options: SCHOLARSHIP_FILTER_OPTIONS.degreeLevels,
    },
    {
      id: 'filter-sch-field',
      key: 'field',
      label: 'Field of Study',
      options: SCHOLARSHIP_FILTER_OPTIONS.fields,
    },
    {
      id: 'filter-sch-type',
      key: 'scholarshipType',
      label: 'Scholarship Type',
      options: SCHOLARSHIP_FILTER_OPTIONS.scholarshipTypes,
    },
    {
      id: 'filter-sch-university',
      key: 'university',
      label: 'University',
      options: SCHOLARSHIP_FILTER_OPTIONS.universities,
    },
  ];

  return (
    <div className="sch-filters">
      <div className="sch-filters__mobile-bar">
        <button
          type="button"
          className="sch-filters__toggle"
          aria-expanded={mobileOpen}
          aria-controls="sch-filters-panel"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span className="sch-filters__toggle-left">
            <SlidersHorizontal size={16} aria-hidden="true" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="sch-filters__badge">{activeFilterCount}</span>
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
            className="sch-filters__clear-mobile"
            onClick={onClearAll}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>

      <div
        id="sch-filters-panel"
        className={`sch-filters__panel ${mobileOpen ? 'sch-filters__panel--open' : ''}`}
      >
        <div className="sch-filters__grid">
          {filterSelects.map((item) => (
            <div key={item.key} className="sch-filters__field">
              <label htmlFor={item.id} className="sch-filters__label">
                {item.label}
              </label>
              <div className="sch-filters__select-wrap">
                <select
                  id={item.id}
                  className="sch-filters__select"
                  value={filters[item.key]}
                  onChange={(e) => onFilterChange(item.key, e.target.value)}
                >
                  {item.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className="sch-filters__chevron" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>

        <div className="sch-filters__actions">
          <button
            type="button"
            className="sch-filters__clear"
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

export default ScholarshipFilters;

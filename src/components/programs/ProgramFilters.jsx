import { useState } from 'react';
import {
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { PROGRAM_FILTER_OPTIONS } from '../../data/programs';
import './ProgramFilters.css';

function ProgramFilters({
  filters,
  onFilterChange,
  onClearAll,
  activeFilterCount,
  hasActiveControls,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const filterSelects = [
    {
      id: 'filter-prog-country',
      key: 'country',
      label: 'Country',
      options: PROGRAM_FILTER_OPTIONS.countries,
    },
    {
      id: 'filter-prog-university',
      key: 'university',
      label: 'University',
      options: PROGRAM_FILTER_OPTIONS.universities,
    },
    {
      id: 'filter-prog-degree',
      key: 'degreeLevel',
      label: 'Degree Level',
      options: PROGRAM_FILTER_OPTIONS.degreeLevels,
    },
    {
      id: 'filter-prog-field',
      key: 'field',
      label: 'Field of Study',
      options: PROGRAM_FILTER_OPTIONS.fields,
    },
    {
      id: 'filter-prog-mode',
      key: 'studyMode',
      label: 'Study Mode',
      options: PROGRAM_FILTER_OPTIONS.studyModes,
    },
    {
      id: 'filter-prog-duration',
      key: 'duration',
      label: 'Duration',
      options: PROGRAM_FILTER_OPTIONS.durations,
    },
    {
      id: 'filter-prog-intake',
      key: 'intake',
      label: 'Intake',
      options: PROGRAM_FILTER_OPTIONS.intakes,
    },
  ];

  return (
    <div className="prog-filters">
      <div className="prog-filters__mobile-bar">
        <button
          type="button"
          className="prog-filters__toggle"
          aria-expanded={mobileOpen}
          aria-controls="prog-filters-panel"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span className="prog-filters__toggle-left">
            <SlidersHorizontal size={16} aria-hidden="true" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="prog-filters__badge">{activeFilterCount}</span>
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
            className="prog-filters__clear-mobile"
            onClick={onClearAll}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>

      <div
        id="prog-filters-panel"
        className={`prog-filters__panel ${mobileOpen ? 'prog-filters__panel--open' : ''}`}
      >
        <div className="prog-filters__grid">
          {filterSelects.map((item) => (
            <div key={item.key} className="prog-filters__field">
              <label htmlFor={item.id} className="prog-filters__label">
                {item.label}
              </label>
              <div className="prog-filters__select-wrap">
                <select
                  id={item.id}
                  className="prog-filters__select"
                  value={filters[item.key]}
                  onChange={(e) => onFilterChange(item.key, e.target.value)}
                >
                  {item.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className="prog-filters__chevron" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>

        <div className="prog-filters__actions">
          <button
            type="button"
            className="prog-filters__clear"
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

export default ProgramFilters;

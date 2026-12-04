import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { STORY_FILTER_OPTIONS } from '../../data/successStories';
import './SuccessStoryFilters.css';

function SuccessStoryFilters({
  filters,
  onFilterChange,
  onClear,
  activeFilterCount,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const controls = [
    {
      id: 'story-filter-dest',
      key: 'destination',
      label: 'Destination',
      options: STORY_FILTER_OPTIONS.destinations,
    },
    {
      id: 'story-filter-level',
      key: 'studyLevel',
      label: 'Study Level',
      options: STORY_FILTER_OPTIONS.studyLevels,
    },
    {
      id: 'story-filter-field',
      key: 'field',
      label: 'Field',
      options: STORY_FILTER_OPTIONS.fields,
    },
  ];

  return (
    <div className="story-filters">
      <div className="story-filters__mobile-bar">
        <button
          type="button"
          className="story-filters__toggle"
          aria-expanded={mobileOpen}
          aria-controls="story-filters-panel"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span className="story-filters__toggle-left">
            <SlidersHorizontal size={16} aria-hidden="true" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="story-filters__badge">{activeFilterCount}</span>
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
            className="story-filters__clear-mobile"
            onClick={onClear}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>

      <div
        id="story-filters-panel"
        className={`story-filters__panel ${
          mobileOpen ? 'story-filters__panel--open' : ''
        }`.trim()}
      >
        <div className="story-filters__grid">
          {controls.map((item) => (
            <div key={item.key} className="story-filters__field">
              <label htmlFor={item.id} className="story-filters__label">
                {item.label}
              </label>
              <div className="story-filters__select-wrap">
                <select
                  id={item.id}
                  className="story-filters__select"
                  value={filters[item.key]}
                  onChange={(e) => onFilterChange(item.key, e.target.value)}
                >
                  {item.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  className="story-filters__chevron"
                  aria-hidden="true"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="story-filters__actions">
          <button
            type="button"
            className="story-filters__clear"
            onClick={onClear}
            disabled={activeFilterCount === 0}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Clear Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default SuccessStoryFilters;

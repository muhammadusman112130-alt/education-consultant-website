import { RotateCcw, X } from 'lucide-react';
import './ActiveFilters.css';

function ActiveFilters({ chips = [], onClearAll, className = '' }) {
  if (!chips.length) {
    return null;
  }

  return (
    <div
      className={`active-filters ${className}`.trim()}
      aria-label="Active filters"
    >
      <span className="active-filters__label">Active:</span>

      <div className="active-filters__list" role="list">
        {chips.map((chip) => (
          <button
            key={chip.key}
            type="button"
            role="listitem"
            className="active-filters__chip"
            onClick={chip.onRemove}
            aria-label={`Remove filter ${chip.label}: ${chip.value}`}
          >
            <span className="active-filters__chip-key">{chip.label}:</span>
            <span className="active-filters__chip-val">{chip.value}</span>
            <X size={13} className="active-filters__chip-icon" aria-hidden="true" />
          </button>
        ))}
      </div>

      {onClearAll && (
        <button
          type="button"
          className="active-filters__clear-all"
          onClick={onClearAll}
        >
          <RotateCcw size={13} aria-hidden="true" />
          <span>Clear All Filters</span>
        </button>
      )}
    </div>
  );
}

export default ActiveFilters;

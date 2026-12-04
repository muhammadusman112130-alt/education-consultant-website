import { ChevronDown } from 'lucide-react';
import { SCHOLARSHIP_FILTER_OPTIONS } from '../../data/scholarships';
import './ScholarshipSort.css';

function ScholarshipSort({ value, onChange }) {
  return (
    <div className="sch-sort">
      <label htmlFor="scholarship-sort-select" className="sch-sort__label">
        Sort by:
      </label>
      <div className="sch-sort__select-wrap">
        <select
          id="scholarship-sort-select"
          className="sch-sort__select"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {SCHOLARSHIP_FILTER_OPTIONS.sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} className="sch-sort__chevron" aria-hidden="true" />
      </div>
    </div>
  );
}

export default ScholarshipSort;

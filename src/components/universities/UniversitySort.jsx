import { ChevronDown } from 'lucide-react';
import { UNIVERSITY_FILTER_OPTIONS } from '../../data/universities';
import './UniversitySort.css';

function UniversitySort({ value, onChange }) {
  return (
    <div className="uni-sort">
      <label htmlFor="university-sort-select" className="uni-sort__label">
        Sort by:
      </label>
      <div className="uni-sort__select-wrap">
        <select
          id="university-sort-select"
          className="uni-sort__select"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {UNIVERSITY_FILTER_OPTIONS.sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} className="uni-sort__chevron" aria-hidden="true" />
      </div>
    </div>
  );
}

export default UniversitySort;

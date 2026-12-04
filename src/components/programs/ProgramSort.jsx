import { ChevronDown } from 'lucide-react';
import { PROGRAM_FILTER_OPTIONS } from '../../data/programs';
import './ProgramSort.css';

function ProgramSort({ value, onChange }) {
  return (
    <div className="prog-sort">
      <label htmlFor="program-sort-select" className="prog-sort__label">
        Sort by:
      </label>
      <div className="prog-sort__select-wrap">
        <select
          id="program-sort-select"
          className="prog-sort__select"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {PROGRAM_FILTER_OPTIONS.sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} className="prog-sort__chevron" aria-hidden="true" />
      </div>
    </div>
  );
}

export default ProgramSort;

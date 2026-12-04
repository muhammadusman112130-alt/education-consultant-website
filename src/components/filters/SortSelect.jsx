import { ArrowUpDown, ChevronDown } from 'lucide-react';
import './SortSelect.css';

function SortSelect({
  id = 'shared-sort-select',
  label = 'Sort by',
  value,
  onChange,
  options = [],
}) {
  return (
    <div className="shared-sort">
      <label htmlFor={id} className="shared-sort__label">
        <ArrowUpDown size={14} aria-hidden="true" />
        <span>{label}</span>
      </label>

      <div className="shared-sort__select-wrap">
        <select
          id={id}
          className="shared-sort__select"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          className="shared-sort__chevron"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default SortSelect;

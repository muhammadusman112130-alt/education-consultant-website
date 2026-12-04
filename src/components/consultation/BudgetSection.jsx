import { ChevronDown, Info } from 'lucide-react';
import { CONSULTATION_OPTIONS } from '../../data/consultation';

function BudgetSection({ values, onChange }) {
  return (
    <fieldset className="cons-fieldset">
      <legend className="cons-fieldset__legend">
        <span className="cons-fieldset__num">04</span>
        <span>Budget &amp; Funding</span>
      </legend>

      <div className="cons-field cons-field--full">
        <label htmlFor="cons-budget" className="cons-label">
          Estimated Study Budget <span className="cons-opt">(Optional)</span>
        </label>
        <div className="cons-select-wrap">
          <select
            id="cons-budget"
            name="budget"
            className="cons-select"
            value={values.budget}
            onChange={(e) => onChange('budget', e.target.value)}
          >
            <option value="">Select Estimated Budget</option>
            {CONSULTATION_OPTIONS.budgets.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
          <ChevronDown size={16} className="cons-chevron" aria-hidden="true" />
        </div>

        <p className="cons-helper-note">
          <Info size={15} className="cons-helper-note__icon" aria-hidden="true" />
          <span>
            Budget estimates are for initial guidance only and may vary by country,
            university, program, and living costs.
          </span>
        </p>
      </div>
    </fieldset>
  );
}

export default BudgetSection;

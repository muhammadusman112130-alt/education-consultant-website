import { Calendar } from 'lucide-react';
import './ProgramIntakes.css';

function ProgramIntakes({ intakePeriods }) {
  return (
    <div className="prog-intakes">
      <p className="prog-intakes__eyebrow">ACADEMIC INTAKES</p>
      <h2 className="prog-intakes__title">Typical Intake Periods</h2>
      <p className="prog-intakes__note">
        Typical intake periods may vary. Availability and application cut-offs must be
        confirmed with the university.
      </p>

      <div className="prog-intakes__chips">
        {intakePeriods.map((intake) => (
          <div key={intake} className="prog-intakes__chip">
            <Calendar size={17} className="prog-intakes__chip-icon" aria-hidden="true" />
            <span>{intake}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProgramIntakes;

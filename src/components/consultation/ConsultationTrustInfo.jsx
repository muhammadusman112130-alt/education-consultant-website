import { ShieldCheck } from 'lucide-react';
import { BEFORE_YOU_SUBMIT_POINTS } from '../../data/consultation';
import './ConsultationTrustInfo.css';

function ConsultationTrustInfo() {
  return (
    <aside className="cons-trust" aria-label="Before You Submit">
      <div className="cons-trust__header">
        <ShieldCheck size={18} className="cons-trust__icon" aria-hidden="true" />
        <h3 className="cons-trust__title">Before You Submit</h3>
      </div>

      <ul className="cons-trust__list">
        {BEFORE_YOU_SUBMIT_POINTS.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </aside>
  );
}

export default ConsultationTrustInfo;

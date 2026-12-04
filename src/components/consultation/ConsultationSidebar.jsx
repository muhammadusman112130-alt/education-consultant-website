import { Check, Compass } from 'lucide-react';
import { SIDEBAR_EXPLORE_ITEMS } from '../../data/consultation';
import './ConsultationSidebar.css';

function ConsultationSidebar() {
  return (
    <div className="cons-sidebar">
      <div className="cons-sidebar__panel">
        <p className="cons-sidebar__eyebrow">ADVISORY SCOPE</p>
        <h3 className="cons-sidebar__title">What We Can Help You Explore</h3>
        <ul className="cons-sidebar__list">
          {SIDEBAR_EXPLORE_ITEMS.map((item) => (
            <li key={item} className="cons-sidebar__item">
              <Check size={16} className="cons-sidebar__check" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="cons-sidebar__note-card">
        <span className="cons-sidebar__note-icon" aria-hidden="true">
          <Compass size={20} />
        </span>
        <h3 className="cons-sidebar__note-title">Not sure where to start?</h3>
        <p className="cons-sidebar__note-text">
          That&apos;s okay. Tell us what you know, and we can help you understand
          your options.
        </p>
      </div>
    </div>
  );
}

export default ConsultationSidebar;

import { useState } from 'react';
import { AlertCircle, Check, FileText, RotateCcw } from 'lucide-react';
import {
  APPLICATION_CHECKLIST_ITEMS,
  PREPARE_BEFORE_APPLY_ITEMS,
} from '../../data/studyAbroad';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './ApplicationChecklist.css';

function ApplicationChecklist() {
  const [completedIds, setCompletedIds] = useState([]);

  const toggleItem = (id) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const completedCount = completedIds.length;
  const totalCount = APPLICATION_CHECKLIST_ITEMS.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <section className="sa-prep-section" aria-label="Application Preparation and Checklist">
      <Container>
        <div className="sa-prep__grid">
          {/* Left: Prepare Before You Apply (Informational) */}
          <div className="sa-prep__documents">
            <SectionHeading
              eyebrow="PREPARATION"
              title="Prepare Before You Apply"
              description="Organizing your academic and personal details early helps keep applications clear and accurate."
              tone="dark"
            />

            <ul className="sa-doc-list">
              {PREPARE_BEFORE_APPLY_ITEMS.map((item) => (
                <li key={item} className="sa-doc-list__item">
                  <FileText size={16} className="sa-doc-list__icon" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="sa-prep__disclaimer" role="note">
              <AlertCircle size={18} className="sa-prep__disclaimer-icon" aria-hidden="true" />
              <p>
                Required documents vary by university, program, country, and applicant
                profile. Always check the official requirements before submitting an
                application.
              </p>
            </div>
          </div>

          {/* Right: Interactive Frontend-Only Checklist */}
          <div className="sa-checklist-box">
            <div className="sa-checklist-box__top">
              <div>
                <p className="sa-checklist-box__eyebrow">INTERACTIVE PLANNER</p>
                <h2 className="sa-checklist-box__title">Your Application Checklist</h2>
              </div>

              {completedCount > 0 && (
                <button
                  type="button"
                  className="sa-checklist-box__reset"
                  onClick={() => setCompletedIds([])}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div className="sa-checklist-progress" aria-live="polite">
              <div className="sa-checklist-progress__meta">
                <span>
                  <strong>{completedCount}</strong> of <strong>{totalCount}</strong>{' '}
                  steps marked complete
                </span>
                <span>{progressPercent}%</span>
              </div>
              <div className="sa-checklist-progress__track" aria-hidden="true">
                <div
                  className="sa-checklist-progress__fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <ul className="sa-checklist-list">
              {APPLICATION_CHECKLIST_ITEMS.map((item) => {
                const isDone = completedIds.includes(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`sa-checklist-item ${
                        isDone ? 'sa-checklist-item--done' : ''
                      }`.trim()}
                      aria-pressed={isDone}
                      onClick={() => toggleItem(item.id)}
                    >
                      <span className="sa-checklist-item__box" aria-hidden="true">
                        {isDone && <Check size={14} strokeWidth={2.5} />}
                      </span>
                      <span className="sa-checklist-item__label">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="sa-checklist-box__note">
              Temporary frontend checklist for your current session — refreshing the
              page resets progress.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ApplicationChecklist;

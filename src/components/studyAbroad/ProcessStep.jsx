import { Link } from 'react-router-dom';
import { ArrowRight, AlertCircle } from 'lucide-react';
import Reveal from '../Reveal/Reveal';
import './ProcessStep.css';

function ProcessStep({ stage, index }) {
  return (
    <Reveal
      delay={index * 55}
      className={`sa-step ${stage.isFinal ? 'sa-step--final' : ''}`.trim()}
    >
      <div className="sa-step__rail" aria-hidden="true">
        <span className="sa-step__number">{stage.number}</span>
        <span className="sa-step__connector" />
      </div>

      <article className="sa-step__card">
        <div className="sa-step__header">
          <span className="sa-step__eyebrow">STAGE {stage.number}</span>
          <h3 className="sa-step__title">{stage.title}</h3>
        </div>

        <p className="sa-step__description">{stage.description}</p>

        {stage.note && (
          <p className="sa-step__note" role="note">
            <AlertCircle size={15} className="sa-step__note-icon" aria-hidden="true" />
            <span>{stage.note}</span>
          </p>
        )}

        {stage.links && stage.links.length > 0 && (
          <div className="sa-step__actions">
            {stage.links.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className={`sa-step__link ${
                  item.primary ? 'sa-step__link--primary' : ''
                }`.trim()}
              >
                <span>{item.label}</span>
                <ArrowRight size={15} className="sa-step__link-icon" aria-hidden="true" />
              </Link>
            ))}
          </div>
        )}
      </article>
    </Reveal>
  );
}

export default ProcessStep;

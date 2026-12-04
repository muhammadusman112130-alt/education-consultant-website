import { Info } from 'lucide-react';
import './ProgramTuition.css';

function ProgramTuition({ tuitionInfo }) {
  return (
    <div className="prog-tuition">
      <p className="prog-tuition__eyebrow">FEES &amp; PLANNING</p>
      <h2 className="prog-tuition__title">Tuition Information</h2>
      <p className="prog-tuition__lead">
        Tuition varies by university, program and intake.
      </p>

      <div className="prog-tuition__demo-box">
        <span className="prog-tuition__tag">Example / Demo Range</span>
        <p className="prog-tuition__range">{tuitionInfo.exampleRange}</p>
      </div>

      <p className="prog-tuition__note">
        <Info size={16} className="prog-tuition__note-icon" aria-hidden="true" />
        <span>
          Check the university&apos;s official website for the latest tuition information.
        </span>
      </p>
    </div>
  );
}

export default ProgramTuition;

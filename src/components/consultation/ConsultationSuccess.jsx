import { CheckCircle2 } from 'lucide-react';
import Button from '../Button/Button';
import './ConsultationSuccess.css';

function ConsultationSuccess({ onReset }) {
  return (
    <div className="cons-success" role="status" aria-live="polite">
      <div className="cons-success__header">
        <CheckCircle2 size={26} className="cons-success__icon" aria-hidden="true" />
        <h2 className="cons-success__title">
          Thank you. Your consultation request has been submitted.
        </h2>
      </div>

      <p className="cons-success__text">
        Our team can review your request and contact you using the details you
        provided.
      </p>

      <p className="cons-success__demo-note">
        This is currently a frontend demo. Consultation requests will be connected
        to the backend in the next development phase.
      </p>

      <div className="cons-success__actions">
        <Button variant="outline-dark" size="sm" onClick={onReset}>
          Submit Another Request
        </Button>
        <Button to="/countries" variant="dark" size="sm">
          Explore Study Destinations
        </Button>
      </div>
    </div>
  );
}

export default ConsultationSuccess;

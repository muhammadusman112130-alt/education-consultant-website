import { Quote } from 'lucide-react';
import './TestimonialCard.css';

function TestimonialCard({ testimonial }) {
  return (
    <article className="demo-testimonial-card">
      <div>
        <div className="demo-testimonial-card__top">
          <Quote size={20} className="demo-testimonial-card__icon" aria-hidden="true" />
          <span className="demo-testimonial-card__badge">Demo Testimonial</span>
        </div>

        <blockquote className="demo-testimonial-card__quote">
          “{testimonial.quote}”
        </blockquote>
      </div>

      <div className="demo-testimonial-card__footer">
        <p className="demo-testimonial-card__name">{testimonial.name}</p>
        <p className="demo-testimonial-card__meta">
          {testimonial.program} ·{' '}
          <span className="demo-testimonial-card__dest">{testimonial.destination}</span>
        </p>
      </div>
    </article>
  );
}

export default TestimonialCard;

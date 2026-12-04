import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DEMO_TESTIMONIALS } from '../../data/successStories';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import TestimonialCard from './TestimonialCard';
import './TestimonialSlider.css';

function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const touchStartX = useRef(null);

  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth <= 720) {
        setItemsPerView(1);
      } else if (window.innerWidth <= 1080) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateView();
    window.addEventListener('resize', updateView);
    return () => window.removeEventListener('resize', updateView);
  }, []);

  const maxIndex = Math.max(0, DEMO_TESTIMONIALS.length - itemsPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <section className="testimonial-slider-section" aria-label="What Students Say">
      <Container>
        <div className="testimonial-slider__header">
          <SectionHeading
            eyebrow="DEMO TESTIMONIALS"
            title="What Students Say"
            description="Sample student reflections illustrating how clarity and structured guidance support study abroad planning."
            tone="dark"
          />

          <div className="testimonial-slider__controls" aria-label="Testimonial slider controls">
            <button
              type="button"
              className="testimonial-slider__btn"
              onClick={handlePrev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="testimonial-slider__btn"
              onClick={handleNext}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="testimonial-slider__viewport"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="testimonial-slider__track"
            style={{
              '--items-per-view': itemsPerView,
              transform: `translateX(-${(safeIndex * 100) / itemsPerView}%)`,
            }}
          >
            {DEMO_TESTIMONIALS.map((item) => (
              <div key={item.id} className="testimonial-slider__slide">
                <TestimonialCard testimonial={item} />
              </div>
            ))}
          </div>
        </div>

        <div className="testimonial-slider__dots" role="tablist" aria-label="Testimonial slides">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={safeIndex === idx}
              aria-label={`Show testimonial group ${idx + 1}`}
              className={`testimonial-slider__dot ${
                safeIndex === idx ? 'testimonial-slider__dot--active' : ''
              }`.trim()}
              onClick={() => setCurrentIndex(idx)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default TestimonialSlider;

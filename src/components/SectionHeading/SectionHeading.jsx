import './SectionHeading.css';

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  className = '',
}) {
  return (
    <header
      className={`section-heading section-heading--${align} section-heading--${tone} ${className}`.trim()}
    >
      {eyebrow && <p className="section-heading__eyebrow">{eyebrow}</p>}
      <h2 className="section-heading__title">{title}</h2>
      {description && <p className="section-heading__description">{description}</p>}
    </header>
  );
}

export default SectionHeading;

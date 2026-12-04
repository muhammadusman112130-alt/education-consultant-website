import { SearchX } from 'lucide-react';
import Button from '../Button/Button';
import './EmptyResults.css';

function EmptyResults({
  title = 'No results found.',
  description = 'Try another search keyword or adjust your selected filters.',
  actionLabel = 'Clear All Filters',
  onClear,
  headingLevel = 'h2',
}) {
  const Heading = headingLevel === 'h3' ? 'h3' : 'h2';

  return (
    <div className="empty-results" role="status">
      <div className="empty-results__icon" aria-hidden="true">
        <SearchX size={28} strokeWidth={1.6} />
      </div>
      <Heading className="empty-results__title">{title}</Heading>
      <p className="empty-results__text">{description}</p>
      {onClear && (
        <Button variant="primary" size="md" onClick={onClear}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export default EmptyResults;

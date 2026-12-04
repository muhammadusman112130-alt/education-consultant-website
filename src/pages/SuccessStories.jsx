import { useCallback, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  SUCCESS_STORIES_DATA,
  STORY_FILTER_OPTIONS,
  filterStories,
  getFeaturedStory,
} from '../data/successStories';
import {
  buildCleanSearchParams,
  encodeCountryQueryValue,
  resolveCountryParam,
  resolveDegreeParam,
  resolveOptionParam,
  toFilterSlug,
} from '../utils/filterUtils';
import Container from '../components/Container/Container';
import Button from '../components/Button/Button';
import FeaturedSuccessStory from '../components/successStories/FeaturedSuccessStory';
import SuccessStoryFilters from '../components/successStories/SuccessStoryFilters';
import SuccessStoryCard from '../components/successStories/SuccessStoryCard';
import TestimonialSlider from '../components/successStories/TestimonialSlider';
import SuccessStoryCTA from '../components/successStories/SuccessStoryCTA';
import SearchInput from '../components/filters/SearchInput';
import ActiveFilters from '../components/filters/ActiveFilters';
import EmptyResults from '../components/filters/EmptyResults';
import './SuccessStories.css';

const INITIAL_FILTERS = {
  destination: 'All',
  studyLevel: 'All',
  field: 'All',
};

function SuccessStories() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const filters = useMemo(
    () => ({
      destination: resolveCountryParam(
        searchParams.get('destination'),
        STORY_FILTER_OPTIONS.destinations,
        INITIAL_FILTERS.destination
      ),
      studyLevel: resolveDegreeParam(
        searchParams.get('level'),
        STORY_FILTER_OPTIONS.studyLevels,
        INITIAL_FILTERS.studyLevel
      ),
      field: resolveOptionParam(
        searchParams.get('field'),
        STORY_FILTER_OPTIONS.fields,
        INITIAL_FILTERS.field
      ),
    }),
    [searchParams]
  );

  const syncParams = useCallback(
    (nextSearch, nextFilters) => {
      const next = buildCleanSearchParams([
        ['search', nextSearch],
        [
          'destination',
          nextFilters.destination !== INITIAL_FILTERS.destination
            ? encodeCountryQueryValue(nextFilters.destination)
            : '',
        ],
        [
          'level',
          nextFilters.studyLevel !== INITIAL_FILTERS.studyLevel
            ? toFilterSlug(nextFilters.studyLevel)
            : '',
        ],
        [
          'field',
          nextFilters.field !== INITIAL_FILTERS.field
            ? toFilterSlug(nextFilters.field)
            : '',
        ],
      ]);
      setSearchParams(next, { replace: true });
    },
    [setSearchParams]
  );

  const handleSearchChange = (value) => {
    syncParams(value, filters);
  };

  const handleFilterChange = (key, value) => {
    syncParams(search, { ...filters, [key]: value });
  };

  const handleClear = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const activeFilterCount = useMemo(() => {
    return Object.values(filters).filter((val) => val !== 'All').length;
  }, [filters]);

  const isDefaultView = !search.trim() && activeFilterCount === 0;
  const featuredStory = useMemo(() => getFeaturedStory(SUCCESS_STORIES_DATA), []);

  const activeChips = useMemo(() => {
    const chips = [];
    if (search.trim()) {
      chips.push({
        key: 'search',
        label: 'Search',
        value: search.trim(),
        onRemove: () => syncParams('', filters),
      });
    }
    if (filters.destination !== INITIAL_FILTERS.destination) {
      chips.push({
        key: 'destination',
        label: 'Destination',
        value: filters.destination,
        onRemove: () =>
          syncParams(search, {
            ...filters,
            destination: INITIAL_FILTERS.destination,
          }),
      });
    }
    if (filters.studyLevel !== INITIAL_FILTERS.studyLevel) {
      chips.push({
        key: 'studyLevel',
        label: 'Study Level',
        value: filters.studyLevel,
        onRemove: () =>
          syncParams(search, {
            ...filters,
            studyLevel: INITIAL_FILTERS.studyLevel,
          }),
      });
    }
    if (filters.field !== INITIAL_FILTERS.field) {
      chips.push({
        key: 'field',
        label: 'Field',
        value: filters.field,
        onRemove: () =>
          syncParams(search, { ...filters, field: INITIAL_FILTERS.field }),
      });
    }
    return chips;
  }, [search, filters, syncParams]);

  const filteredStories = useMemo(() => {
    return filterStories(SUCCESS_STORIES_DATA, { search, ...filters });
  }, [search, filters]);

  const gridStories = useMemo(() => {
    if (isDefaultView && featuredStory) {
      return filteredStories.filter((item) => item.id !== featuredStory.id);
    }
    return filteredStories;
  }, [filteredStories, isDefaultView, featuredStory]);

  const countLabel =
    filteredStories.length === 1
      ? '1 Story'
      : `${filteredStories.length} Stories`;

  return (
    <div className="stories-page">
      <section className="stories-hero" aria-label="Student Stories Header">
        <Container>
          <nav className="stories-hero__breadcrumb" aria-label="Breadcrumb">
            <ol className="stories-hero__breadcrumb-list">
              <li>
                <Link to="/" className="stories-hero__breadcrumb-link">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="stories-hero__breadcrumb-sep">
                <ChevronRight size={14} />
              </li>
              <li className="stories-hero__breadcrumb-current" aria-current="page">
                Success Stories
              </li>
            </ol>
          </nav>

          <p className="stories-hero__eyebrow">STUDENT STORIES</p>
          <h1 className="stories-hero__title">
            Every Journey Starts With a{' '}
            <span className="stories-hero__accent">Goal.</span>
          </h1>
          <p className="stories-hero__lead">
            Explore experiences and stories that show different paths students can
            take when planning their education abroad.
          </p>

          <div className="stories-hero__actions">
            <Button
              to="/consultation"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Get Free Consultation
            </Button>
            <Button to="/countries" variant="outline-light" size="lg">
              Explore Destinations
            </Button>
          </div>
        </Container>
      </section>

      <section className="stories-catalog" aria-label="Sample Student Stories">
        <Container>
          <div className="stories-controls">
            <SearchInput
              id="story-search-input"
              label="Search student stories by student, country, university, program, or text"
              placeholder="Search student stories by name, university, country, or program..."
              value={search}
              onChange={handleSearchChange}
              onClear={() => handleSearchChange('')}
              clearLabel="Clear student story search"
            />

            <SuccessStoryFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onClear={handleClear}
              activeFilterCount={activeFilterCount}
            />

            <ActiveFilters
              chips={activeChips}
              onClearAll={handleClear}
              className="stories-active-filters"
            />
          </div>

          <div className="stories-results-header">
            <h2 className="stories-results-count" aria-live="polite">
              {countLabel}
            </h2>
            <p className="stories-sample-note">
              Illustrative sample stories provided for frontend demonstration.
            </p>
          </div>

          {filteredStories.length > 0 ? (
            <>
              {isDefaultView && featuredStory && (
                <FeaturedSuccessStory story={featuredStory} />
              )}

              {gridStories.length > 0 && (
                <div className="stories-grid">
                  {gridStories.map((story) => (
                    <SuccessStoryCard key={story.id} story={story} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <EmptyResults
              headingLevel="h3"
              title="No stories match your selected filters."
              description="Try another search keyword or adjust your destination, study level, or field filters."
              onClear={handleClear}
            />
          )}
        </Container>
      </section>

      <TestimonialSlider />
      <SuccessStoryCTA />
    </div>
  );
}

export default SuccessStories;

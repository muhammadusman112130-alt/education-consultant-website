import { useCallback, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import {
  PROGRAMS_DATA,
  PROGRAM_FILTER_OPTIONS,
  filterAndSortPrograms,
} from '../data/programs';
import {
  buildCleanSearchParams,
  encodeCountryQueryValue,
  resolveCountryParam,
  resolveDegreeParam,
  resolveOptionParam,
  resolveSortParam,
  toFilterSlug,
} from '../utils/filterUtils';
import Container from '../components/Container/Container';
import ProgramSearch from '../components/programs/ProgramSearch';
import ProgramFilters from '../components/programs/ProgramFilters';
import ProgramSort from '../components/programs/ProgramSort';
import ProgramCard from '../components/programs/ProgramCard';
import ActiveFilters from '../components/filters/ActiveFilters';
import EmptyResults from '../components/filters/EmptyResults';
import ConsultationCTA from '../components/home/ConsultationCTA';
import './Programs.css';

const INITIAL_FILTERS = {
  country: 'All Countries',
  university: 'All Universities',
  degreeLevel: 'All Levels',
  field: 'All Fields',
  studyMode: 'All Modes',
  duration: 'All Durations',
  intake: 'All Intakes',
};
const DEFAULT_SORT = 'recommended';

function Programs() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const filters = useMemo(
    () => ({
      country: resolveCountryParam(
        searchParams.get('country'),
        PROGRAM_FILTER_OPTIONS.countries,
        INITIAL_FILTERS.country
      ),
      university: resolveOptionParam(
        searchParams.get('university'),
        PROGRAM_FILTER_OPTIONS.universities,
        INITIAL_FILTERS.university
      ),
      degreeLevel: resolveDegreeParam(
        searchParams.get('degree'),
        PROGRAM_FILTER_OPTIONS.degreeLevels,
        INITIAL_FILTERS.degreeLevel
      ),
      field: resolveOptionParam(
        searchParams.get('field'),
        PROGRAM_FILTER_OPTIONS.fields,
        INITIAL_FILTERS.field
      ),
      studyMode: resolveOptionParam(
        searchParams.get('mode'),
        PROGRAM_FILTER_OPTIONS.studyModes,
        INITIAL_FILTERS.studyMode
      ),
      duration: resolveOptionParam(
        searchParams.get('duration'),
        PROGRAM_FILTER_OPTIONS.durations,
        INITIAL_FILTERS.duration
      ),
      intake: resolveOptionParam(
        searchParams.get('intake'),
        PROGRAM_FILTER_OPTIONS.intakes,
        INITIAL_FILTERS.intake
      ),
    }),
    [searchParams]
  );

  const sortBy = useMemo(
    () =>
      resolveSortParam(
        searchParams.get('sort'),
        PROGRAM_FILTER_OPTIONS.sortOptions,
        DEFAULT_SORT
      ),
    [searchParams]
  );

  const syncParams = useCallback(
    (nextSearch, nextFilters, nextSort) => {
      const next = buildCleanSearchParams([
        ['search', nextSearch],
        [
          'country',
          nextFilters.country !== INITIAL_FILTERS.country
            ? encodeCountryQueryValue(nextFilters.country)
            : '',
        ],
        [
          'university',
          nextFilters.university !== INITIAL_FILTERS.university
            ? toFilterSlug(nextFilters.university)
            : '',
        ],
        [
          'degree',
          nextFilters.degreeLevel !== INITIAL_FILTERS.degreeLevel
            ? toFilterSlug(nextFilters.degreeLevel)
            : '',
        ],
        [
          'field',
          nextFilters.field !== INITIAL_FILTERS.field
            ? toFilterSlug(nextFilters.field)
            : '',
        ],
        [
          'mode',
          nextFilters.studyMode !== INITIAL_FILTERS.studyMode
            ? toFilterSlug(nextFilters.studyMode)
            : '',
        ],
        [
          'duration',
          nextFilters.duration !== INITIAL_FILTERS.duration
            ? toFilterSlug(nextFilters.duration)
            : '',
        ],
        [
          'intake',
          nextFilters.intake !== INITIAL_FILTERS.intake
            ? toFilterSlug(nextFilters.intake)
            : '',
        ],
        ['sort', nextSort !== DEFAULT_SORT ? nextSort : ''],
      ]);
      setSearchParams(next, { replace: true });
    },
    [setSearchParams]
  );

  const handleSearchChange = (value) => {
    syncParams(value, filters, sortBy);
  };

  const handleFilterChange = (key, value) => {
    syncParams(search, { ...filters, [key]: value }, sortBy);
  };

  const handleSortChange = (value) => {
    syncParams(search, filters, value);
  };

  const handleClearAll = useCallback(() => {
    setSearchParams(sortBy !== DEFAULT_SORT ? { sort: sortBy } : {}, {
      replace: true,
    });
  }, [setSearchParams, sortBy]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.country !== INITIAL_FILTERS.country) count += 1;
    if (filters.university !== INITIAL_FILTERS.university) count += 1;
    if (filters.degreeLevel !== INITIAL_FILTERS.degreeLevel) count += 1;
    if (filters.field !== INITIAL_FILTERS.field) count += 1;
    if (filters.studyMode !== INITIAL_FILTERS.studyMode) count += 1;
    if (filters.duration !== INITIAL_FILTERS.duration) count += 1;
    if (filters.intake !== INITIAL_FILTERS.intake) count += 1;
    return count;
  }, [filters]);

  const hasActiveControls = Boolean(search.trim()) || activeFilterCount > 0;

  const activeChips = useMemo(() => {
    const chips = [];
    if (search.trim()) {
      chips.push({
        key: 'search',
        label: 'Search',
        value: search.trim(),
        onRemove: () => syncParams('', filters, sortBy),
      });
    }
    if (filters.country !== INITIAL_FILTERS.country) {
      chips.push({
        key: 'country',
        label: 'Country',
        value: filters.country,
        onRemove: () =>
          syncParams(
            search,
            { ...filters, country: INITIAL_FILTERS.country },
            sortBy
          ),
      });
    }
    if (filters.university !== INITIAL_FILTERS.university) {
      chips.push({
        key: 'university',
        label: 'University',
        value: filters.university,
        onRemove: () =>
          syncParams(
            search,
            { ...filters, university: INITIAL_FILTERS.university },
            sortBy
          ),
      });
    }
    if (filters.degreeLevel !== INITIAL_FILTERS.degreeLevel) {
      chips.push({
        key: 'degreeLevel',
        label: 'Degree',
        value: filters.degreeLevel,
        onRemove: () =>
          syncParams(
            search,
            { ...filters, degreeLevel: INITIAL_FILTERS.degreeLevel },
            sortBy
          ),
      });
    }
    if (filters.field !== INITIAL_FILTERS.field) {
      chips.push({
        key: 'field',
        label: 'Field',
        value: filters.field,
        onRemove: () =>
          syncParams(
            search,
            { ...filters, field: INITIAL_FILTERS.field },
            sortBy
          ),
      });
    }
    if (filters.studyMode !== INITIAL_FILTERS.studyMode) {
      chips.push({
        key: 'studyMode',
        label: 'Mode',
        value: filters.studyMode,
        onRemove: () =>
          syncParams(
            search,
            { ...filters, studyMode: INITIAL_FILTERS.studyMode },
            sortBy
          ),
      });
    }
    if (filters.duration !== INITIAL_FILTERS.duration) {
      chips.push({
        key: 'duration',
        label: 'Duration',
        value: filters.duration,
        onRemove: () =>
          syncParams(
            search,
            { ...filters, duration: INITIAL_FILTERS.duration },
            sortBy
          ),
      });
    }
    if (filters.intake !== INITIAL_FILTERS.intake) {
      chips.push({
        key: 'intake',
        label: 'Intake',
        value: filters.intake,
        onRemove: () =>
          syncParams(
            search,
            { ...filters, intake: INITIAL_FILTERS.intake },
            sortBy
          ),
      });
    }
    return chips;
  }, [search, filters, sortBy, syncParams]);

  const results = useMemo(() => {
    return filterAndSortPrograms(PROGRAMS_DATA, {
      search,
      ...filters,
      sortBy,
    });
  }, [search, filters, sortBy]);

  const countLabel =
    results.length === 1
      ? '1 Program Found'
      : `${results.length} Programs Found`;

  return (
    <div className="programs-page">
      <section className="programs-hero" aria-label="Study Programs Header">
        <Container>
          <nav className="programs-hero__breadcrumb" aria-label="Breadcrumb">
            <ol className="programs-hero__breadcrumb-list">
              <li>
                <Link to="/" className="programs-hero__breadcrumb-link">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="programs-hero__breadcrumb-sep">
                <ChevronRight size={14} />
              </li>
              <li className="programs-hero__breadcrumb-current" aria-current="page">
                Programs
              </li>
            </ol>
          </nav>

          <p className="programs-hero__eyebrow">STUDY PROGRAMS</p>
          <h1 className="programs-hero__title">
            Find the right program for your{' '}
            <span className="programs-hero__accent">future.</span>
          </h1>
          <p className="programs-hero__lead">
            Explore degrees and study programs across universities and destinations
            that match your academic goals.
          </p>
        </Container>
      </section>

      <section className="programs-catalog" aria-label="Programs Directory">
        <Container>
          <div className="programs-controls">
            <ProgramSearch
              value={search}
              onChange={handleSearchChange}
              onClear={() => handleSearchChange('')}
            />

            <ProgramFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearAll={handleClearAll}
              activeFilterCount={activeFilterCount}
              hasActiveControls={hasActiveControls}
            />

            <ActiveFilters chips={activeChips} onClearAll={handleClearAll} />
          </div>

          <div className="programs-results-header">
            <h2 className="programs-results-count" aria-live="polite">
              {countLabel}
            </h2>
            <ProgramSort value={sortBy} onChange={handleSortChange} />
          </div>

          {results.length > 0 ? (
            <div className="programs-grid">
              {results.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          ) : (
            <EmptyResults
              headingLevel="h3"
              title="No programs found."
              description="Try changing your search keyword or adjusting your selected filters to discover more options."
              onClear={handleClearAll}
            />
          )}
        </Container>
      </section>

      <ConsultationCTA
        eyebrow="NEED GUIDANCE?"
        title="Not sure which program is right for you?"
        description="Share your academic background and goals with us and get initial guidance on suitable study options."
      />
    </div>
  );
}

export default Programs;

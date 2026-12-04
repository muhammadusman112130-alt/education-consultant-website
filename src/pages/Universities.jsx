import { useCallback, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import {
  UNIVERSITIES_DATA,
  UNIVERSITY_FILTER_OPTIONS,
  filterAndSortUniversities,
} from '../data/universities';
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
import UniversitySearch from '../components/universities/UniversitySearch';
import UniversityFilters from '../components/universities/UniversityFilters';
import UniversitySort from '../components/universities/UniversitySort';
import UniversityCard from '../components/universities/UniversityCard';
import ActiveFilters from '../components/filters/ActiveFilters';
import EmptyResults from '../components/filters/EmptyResults';
import ConsultationCTA from '../components/home/ConsultationCTA';
import './Universities.css';

const INITIAL_FILTERS = {
  country: 'All Countries',
  studyLevel: 'All Levels',
  field: 'All Fields',
  city: 'All Cities',
};
const DEFAULT_SORT = 'recommended';

function Universities() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const filters = useMemo(
    () => ({
      country: resolveCountryParam(
        searchParams.get('country'),
        UNIVERSITY_FILTER_OPTIONS.countries,
        INITIAL_FILTERS.country
      ),
      studyLevel: resolveDegreeParam(
        searchParams.get('level'),
        UNIVERSITY_FILTER_OPTIONS.studyLevels,
        INITIAL_FILTERS.studyLevel
      ),
      field: resolveOptionParam(
        searchParams.get('field'),
        UNIVERSITY_FILTER_OPTIONS.fields,
        INITIAL_FILTERS.field
      ),
      city: resolveOptionParam(
        searchParams.get('city'),
        UNIVERSITY_FILTER_OPTIONS.cities,
        INITIAL_FILTERS.city
      ),
    }),
    [searchParams]
  );

  const sortBy = useMemo(
    () =>
      resolveSortParam(
        searchParams.get('sort'),
        UNIVERSITY_FILTER_OPTIONS.sortOptions,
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
        [
          'city',
          nextFilters.city !== INITIAL_FILTERS.city
            ? toFilterSlug(nextFilters.city)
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
    if (filters.studyLevel !== INITIAL_FILTERS.studyLevel) count += 1;
    if (filters.field !== INITIAL_FILTERS.field) count += 1;
    if (filters.city !== INITIAL_FILTERS.city) count += 1;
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
    if (filters.studyLevel !== INITIAL_FILTERS.studyLevel) {
      chips.push({
        key: 'studyLevel',
        label: 'Study Level',
        value: filters.studyLevel,
        onRemove: () =>
          syncParams(
            search,
            { ...filters, studyLevel: INITIAL_FILTERS.studyLevel },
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
    if (filters.city !== INITIAL_FILTERS.city) {
      chips.push({
        key: 'city',
        label: 'City',
        value: filters.city,
        onRemove: () =>
          syncParams(search, { ...filters, city: INITIAL_FILTERS.city }, sortBy),
      });
    }
    return chips;
  }, [search, filters, sortBy, syncParams]);

  const results = useMemo(() => {
    return filterAndSortUniversities(UNIVERSITIES_DATA, {
      search,
      ...filters,
      sortBy,
    });
  }, [search, filters, sortBy]);

  const countLabel =
    results.length === 1
      ? '1 University Found'
      : `${results.length} Universities Found`;

  return (
    <div className="universities-page">
      <section className="universities-hero" aria-label="Universities Directory Header">
        <Container>
          <nav className="universities-hero__breadcrumb" aria-label="Breadcrumb">
            <ol className="universities-hero__breadcrumb-list">
              <li>
                <Link to="/" className="universities-hero__breadcrumb-link">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="universities-hero__breadcrumb-sep">
                <ChevronRight size={14} />
              </li>
              <li className="universities-hero__breadcrumb-current" aria-current="page">
                Universities
              </li>
            </ol>
          </nav>

          <p className="universities-hero__eyebrow">UNIVERSITIES</p>
          <h1 className="universities-hero__title">
            Find a university that fits your{' '}
            <span className="universities-hero__accent">future.</span>
          </h1>
          <p className="universities-hero__lead">
            Explore universities, discover programs and compare study opportunities
            across leading destinations.
          </p>
        </Container>
      </section>

      <section className="universities-catalog" aria-label="Universities Directory">
        <Container>
          <div className="universities-controls">
            <UniversitySearch
              value={search}
              onChange={handleSearchChange}
              onClear={() => handleSearchChange('')}
            />

            <UniversityFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearAll={handleClearAll}
              activeFilterCount={activeFilterCount}
              hasActiveControls={hasActiveControls}
            />

            <ActiveFilters chips={activeChips} onClearAll={handleClearAll} />
          </div>

          <div className="universities-results-header">
            <h2 className="universities-results-count" aria-live="polite">
              {countLabel}
            </h2>
            <UniversitySort value={sortBy} onChange={handleSortChange} />
          </div>

          {results.length > 0 ? (
            <div className="universities-grid">
              {results.map((university) => (
                <UniversityCard key={university.id} university={university} />
              ))}
            </div>
          ) : (
            <EmptyResults
              headingLevel="h3"
              title="No universities found."
              description="Try another search keyword or adjust your country, study level, field, or city filters."
              onClear={handleClearAll}
            />
          )}
        </Container>
      </section>

      <ConsultationCTA
        eyebrow="NEED GUIDANCE?"
        title="Need help choosing the right university?"
        description="Our consultants can help you understand your options based on your academic goals."
      />
    </div>
  );
}

export default Universities;

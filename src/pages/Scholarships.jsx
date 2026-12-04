import { useCallback, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, ChevronRight } from 'lucide-react';
import {
  SCHOLARSHIPS_DATA,
  SCHOLARSHIP_FILTER_OPTIONS,
  filterAndSortScholarships,
} from '../data/scholarships';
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
import ScholarshipSearch from '../components/scholarships/ScholarshipSearch';
import ScholarshipFilters from '../components/scholarships/ScholarshipFilters';
import ScholarshipSort from '../components/scholarships/ScholarshipSort';
import ScholarshipCard from '../components/scholarships/ScholarshipCard';
import ActiveFilters from '../components/filters/ActiveFilters';
import EmptyResults from '../components/filters/EmptyResults';
import ConsultationCTA from '../components/home/ConsultationCTA';
import './Scholarships.css';

const INITIAL_FILTERS = {
  country: 'All Countries',
  degreeLevel: 'All Levels',
  field: 'All Fields',
  scholarshipType: 'All Types',
  university: 'All Universities',
};
const DEFAULT_SORT = 'recommended';

function Scholarships() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const filters = useMemo(
    () => ({
      country: resolveCountryParam(
        searchParams.get('country'),
        SCHOLARSHIP_FILTER_OPTIONS.countries,
        INITIAL_FILTERS.country
      ),
      degreeLevel: resolveDegreeParam(
        searchParams.get('degree'),
        SCHOLARSHIP_FILTER_OPTIONS.degreeLevels,
        INITIAL_FILTERS.degreeLevel
      ),
      field: resolveOptionParam(
        searchParams.get('field'),
        SCHOLARSHIP_FILTER_OPTIONS.fields,
        INITIAL_FILTERS.field
      ),
      scholarshipType: resolveOptionParam(
        searchParams.get('type'),
        SCHOLARSHIP_FILTER_OPTIONS.scholarshipTypes,
        INITIAL_FILTERS.scholarshipType
      ),
      university: resolveOptionParam(
        searchParams.get('university'),
        SCHOLARSHIP_FILTER_OPTIONS.universities,
        INITIAL_FILTERS.university
      ),
    }),
    [searchParams]
  );

  const sortBy = useMemo(
    () =>
      resolveSortParam(
        searchParams.get('sort'),
        SCHOLARSHIP_FILTER_OPTIONS.sortOptions,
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
          'type',
          nextFilters.scholarshipType !== INITIAL_FILTERS.scholarshipType
            ? toFilterSlug(nextFilters.scholarshipType)
            : '',
        ],
        [
          'university',
          nextFilters.university !== INITIAL_FILTERS.university
            ? toFilterSlug(nextFilters.university)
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
    if (filters.degreeLevel !== INITIAL_FILTERS.degreeLevel) count += 1;
    if (filters.field !== INITIAL_FILTERS.field) count += 1;
    if (filters.scholarshipType !== INITIAL_FILTERS.scholarshipType) count += 1;
    if (filters.university !== INITIAL_FILTERS.university) count += 1;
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
    if (filters.scholarshipType !== INITIAL_FILTERS.scholarshipType) {
      chips.push({
        key: 'scholarshipType',
        label: 'Type',
        value: filters.scholarshipType,
        onRemove: () =>
          syncParams(
            search,
            { ...filters, scholarshipType: INITIAL_FILTERS.scholarshipType },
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
    return chips;
  }, [search, filters, sortBy, syncParams]);

  const results = useMemo(() => {
    return filterAndSortScholarships(SCHOLARSHIPS_DATA, {
      search,
      ...filters,
      sortBy,
    });
  }, [search, filters, sortBy]);

  const countLabel =
    results.length === 1
      ? '1 Scholarship Found'
      : `${results.length} Scholarships Found`;

  return (
    <div className="scholarships-page">
      <section className="scholarships-hero" aria-label="Scholarships Header">
        <Container>
          <nav className="scholarships-hero__breadcrumb" aria-label="Breadcrumb">
            <ol className="scholarships-hero__breadcrumb-list">
              <li>
                <Link to="/" className="scholarships-hero__breadcrumb-link">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="scholarships-hero__breadcrumb-sep">
                <ChevronRight size={14} />
              </li>
              <li className="scholarships-hero__breadcrumb-current" aria-current="page">
                Scholarships
              </li>
            </ol>
          </nav>

          <p className="scholarships-hero__eyebrow">FUND YOUR STUDIES</p>
          <h1 className="scholarships-hero__title">
            Find Scholarships That Support Your{' '}
            <span className="scholarships-hero__accent">Future.</span>
          </h1>
          <p className="scholarships-hero__lead">
            Explore scholarship opportunities and funding options for international
            students.
          </p>
        </Container>
      </section>

      <section className="scholarships-catalog" aria-label="Scholarships Directory">
        <Container>
          <div className="scholarships-controls">
            <ScholarshipSearch
              value={search}
              onChange={handleSearchChange}
              onClear={() => handleSearchChange('')}
            />

            <ScholarshipFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearAll={handleClearAll}
              activeFilterCount={activeFilterCount}
              hasActiveControls={hasActiveControls}
            />

            <ActiveFilters chips={activeChips} onClearAll={handleClearAll} />
          </div>

          <div className="scholarships-disclaimer" role="note">
            <AlertCircle size={17} className="scholarships-disclaimer__icon" aria-hidden="true" />
            <p>
              Information shown is for guidance only. Always verify eligibility,
              deadlines, funding details, and application requirements on the official
              scholarship website.
            </p>
          </div>

          <div className="scholarships-results-header">
            <h2 className="scholarships-results-count" aria-live="polite">
              {countLabel}
            </h2>
            <ScholarshipSort value={sortBy} onChange={handleSortChange} />
          </div>

          {results.length > 0 ? (
            <div className="scholarships-grid">
              {results.map((scholarship) => (
                <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
              ))}
            </div>
          ) : (
            <EmptyResults
              headingLevel="h3"
              title="No scholarships match your current filters."
              description="Try another search keyword or adjust your filters to explore more funding options."
              onClear={handleClearAll}
            />
          )}
        </Container>
      </section>

      <ConsultationCTA
        eyebrow="SCHOLARSHIP GUIDANCE"
        title="Not sure which scholarship is right for you?"
        description="Get guidance based on your academic background, preferred destination, program, and study goals."
      />
    </div>
  );
}

export default Scholarships;

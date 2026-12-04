import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import {
  COUNTRIES_DATA,
  COUNTRY_FILTER_OPTIONS,
  filterCountries,
} from '../data/countries';
import {
  buildCleanSearchParams,
  resolveDegreeParam,
  resolveOptionParam,
  toFilterSlug,
} from '../utils/filterUtils';
import Container from '../components/Container/Container';
import CountrySearch from '../components/countries/CountrySearch';
import CountryFilters from '../components/countries/CountryFilters';
import CountryCard from '../components/countries/CountryCard';
import ActiveFilters from '../components/filters/ActiveFilters';
import EmptyResults from '../components/filters/EmptyResults';
import ConsultationCTA from '../components/home/ConsultationCTA';
import './Countries.css';

const INITIAL_FILTERS = {
  region: 'All',
  studyLevel: 'All',
  popularity: 'All',
};

function Countries() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const filters = useMemo(
    () => ({
      region: resolveOptionParam(
        searchParams.get('region'),
        COUNTRY_FILTER_OPTIONS.regions,
        INITIAL_FILTERS.region
      ),
      studyLevel: resolveDegreeParam(
        searchParams.get('level'),
        COUNTRY_FILTER_OPTIONS.studyLevels,
        INITIAL_FILTERS.studyLevel
      ),
      popularity: resolveOptionParam(
        searchParams.get('popular'),
        COUNTRY_FILTER_OPTIONS.popularity,
        INITIAL_FILTERS.popularity
      ),
    }),
    [searchParams]
  );

  const syncParams = useCallback(
    (nextSearch, nextFilters) => {
      const next = buildCleanSearchParams([
        ['search', nextSearch],
        [
          'region',
          nextFilters.region !== INITIAL_FILTERS.region
            ? toFilterSlug(nextFilters.region)
            : '',
        ],
        [
          'level',
          nextFilters.studyLevel !== INITIAL_FILTERS.studyLevel
            ? toFilterSlug(nextFilters.studyLevel)
            : '',
        ],
        [
          'popular',
          nextFilters.popularity !== INITIAL_FILTERS.popularity
            ? toFilterSlug(nextFilters.popularity)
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

  const handleResetFilters = () => {
    syncParams(search, INITIAL_FILTERS);
  };

  const handleClearAll = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const activeFilterCount = useMemo(() => {
    return Object.values(filters).filter((val) => val !== 'All').length;
  }, [filters]);

  const hasActiveControls = Boolean(search.trim()) || activeFilterCount > 0;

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
    if (filters.region !== INITIAL_FILTERS.region) {
      chips.push({
        key: 'region',
        label: 'Region',
        value: filters.region,
        onRemove: () =>
          syncParams(search, { ...filters, region: INITIAL_FILTERS.region }),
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
    if (filters.popularity !== INITIAL_FILTERS.popularity) {
      chips.push({
        key: 'popularity',
        label: 'Popularity',
        value: filters.popularity,
        onRemove: () =>
          syncParams(search, {
            ...filters,
            popularity: INITIAL_FILTERS.popularity,
          }),
      });
    }
    return chips;
  }, [search, filters, syncParams]);

  const filteredCountries = useMemo(() => {
    return filterCountries(COUNTRIES_DATA, { search, ...filters });
  }, [search, filters]);

  return (
    <div className="countries-page">
      <section className="countries-hero" aria-label="Study Destinations Header">
        <Container>
          <p className="countries-hero__eyebrow">EXPLORE THE WORLD</p>
          <h1 className="countries-hero__title">
            Study <span className="countries-hero__accent">Destinations</span>
          </h1>
          <p className="countries-hero__lead">
            Discover study destinations, understand your options and find the right
            environment for your academic journey.
          </p>
        </Container>
      </section>

      <section className="countries-catalog" aria-label="Destinations Directory">
        <Container>
          <div className="countries-controls">
            <div className="countries-controls__top">
              <div className="countries-controls__search">
                <CountrySearch
                  value={search}
                  onChange={handleSearchChange}
                  onClear={() => handleSearchChange('')}
                />
              </div>

              <div className="countries-controls__meta">
                <p className="countries-controls__count" aria-live="polite">
                  Showing <strong>{filteredCountries.length}</strong> of{' '}
                  <strong>{COUNTRIES_DATA.length}</strong> destinations
                </p>
                {hasActiveControls && (
                  <button
                    type="button"
                    className="countries-controls__clear"
                    onClick={handleClearAll}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    <span>Clear All Filters</span>
                  </button>
                )}
              </div>
            </div>

            <CountryFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={handleResetFilters}
              activeFilterCount={activeFilterCount}
            />

            <ActiveFilters chips={activeChips} onClearAll={handleClearAll} />
          </div>

          {filteredCountries.length > 0 ? (
            <div className="countries-grid">
              {filteredCountries.map((country) => (
                <CountryCard key={country.id} country={country} />
              ))}
            </div>
          ) : (
            <EmptyResults
              title="No destinations found."
              description="Try another country name, region, or adjust your selected filters."
              onClear={handleClearAll}
            />
          )}
        </Container>
      </section>

      <ConsultationCTA />
    </div>
  );
}

export default Countries;

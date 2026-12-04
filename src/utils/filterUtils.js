/**
 * Pure frontend URL query-parameter & option normalization utilities.
 * Structured so client-side filter state cleanly mirrors future REST query parameters.
 */

export function toFilterSlug(value = '') {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const COUNTRY_CANONICAL_ALIASES = {
  uk: ['United Kingdom', 'UK'],
  'united-kingdom': ['United Kingdom', 'UK'],
  britain: ['United Kingdom', 'UK'],
  usa: ['United States', 'USA'],
  us: ['United States', 'USA'],
  'united-states': ['United States', 'USA'],
  canada: ['Canada'],
  australia: ['Australia'],
  germany: ['Germany'],
  italy: ['Italy'],
  france: ['France'],
  netherlands: ['Netherlands'],
};

const DEGREE_ALIASES = {
  bachelor: "Bachelor's",
  bachelors: "Bachelor's",
  undergraduate: "Bachelor's",
  master: "Master's",
  masters: "Master's",
  postgraduate: "Master's",
  phd: 'PhD',
  doctorate: 'PhD',
};

const INTAKE_MONTH_GROUPS = {
  spring: ['january', 'february', 'march', 'april', 'spring'],
  summer: ['may', 'june', 'july', 'august', 'summer'],
  fall: ['september', 'october', 'november', 'fall', 'autumn'],
};

/**
 * Matches a URL parameter value to one of the canonical dropdown options.
 */
export function resolveOptionParam(paramValue, options, defaultValue) {
  if (!paramValue || !Array.isArray(options) || options.length === 0) {
    return defaultValue;
  }

  const trimmed = String(paramValue).trim();
  if (!trimmed) return defaultValue;

  const exact = options.find((opt) => opt === trimmed);
  if (exact) return exact;

  const lower = trimmed.toLowerCase();
  const caseInsensitive = options.find((opt) => opt.toLowerCase() === lower);
  if (caseInsensitive) return caseInsensitive;

  const slug = toFilterSlug(trimmed);
  if (!slug || slug === toFilterSlug(defaultValue)) {
    return defaultValue;
  }

  const bySlug = options.find((opt) => toFilterSlug(opt) === slug);
  return bySlug || defaultValue;
}

/**
 * Resolves country URL params like "uk" or "United Kingdom" against module options
 * (whether the option list uses full names like "United Kingdom" or short forms like "UK").
 */
export function resolveCountryParam(paramValue, options, defaultValue) {
  if (!paramValue) return defaultValue;

  const slug = toFilterSlug(paramValue);
  const candidates = COUNTRY_CANONICAL_ALIASES[slug];

  if (candidates) {
    const matchedAlias = options.find((opt) => candidates.includes(opt));
    if (matchedAlias) return matchedAlias;
  }

  return resolveOptionParam(paramValue, options, defaultValue);
}

/**
 * Resolves degree URL params like "masters", "bachelors", or "phd".
 */
export function resolveDegreeParam(paramValue, options, defaultValue) {
  if (!paramValue) return defaultValue;

  const slug = toFilterSlug(paramValue);
  const alias = DEGREE_ALIASES[slug];
  if (alias && options.includes(alias)) {
    return alias;
  }

  return resolveOptionParam(paramValue, options, defaultValue);
}

/**
 * Validates sort parameter against module sortOptions ({ value, label }).
 */
export function resolveSortParam(paramValue, sortOptions, defaultValue) {
  if (!paramValue || !Array.isArray(sortOptions)) return defaultValue;

  const trimmed = String(paramValue).trim().toLowerCase();
  if (trimmed === 'relevance' || trimmed === 'recommended') {
    const rec = sortOptions.find((opt) => opt.value === 'recommended');
    if (rec) return rec.value;
  }

  const match = sortOptions.find((opt) => opt.value.toLowerCase() === trimmed);
  return match ? match.value : defaultValue;
}

/**
 * Checks whether a program's intakePeriods array aligns with an intake season ("Spring", "Summer", "Fall").
 */
export function matchesIntakePeriod(intakePeriods = [], selectedIntake = 'All Intakes') {
  if (!selectedIntake || selectedIntake === 'All Intakes') {
    return true;
  }

  const key = toFilterSlug(selectedIntake);
  const seasonTerms = INTAKE_MONTH_GROUPS[key];
  const normalizedPeriods = intakePeriods.map((period) => String(period).toLowerCase());

  if (!seasonTerms) {
    return normalizedPeriods.some((period) => period.includes(key));
  }

  return normalizedPeriods.some((period) =>
    seasonTerms.some((term) => period.includes(term))
  );
}

/**
 * Encodes a country label cleanly for URL parameters ("uk", "usa", "canada", etc.).
 */
export function encodeCountryQueryValue(value) {
  if (value === 'United Kingdom' || value === 'UK') return 'uk';
  if (value === 'United States' || value === 'USA') return 'usa';
  return toFilterSlug(value);
}

/**
 * Builds clean URLSearchParams omitting default/empty values.
 */
export function buildCleanSearchParams(paramPairs) {
  const next = new URLSearchParams();
  for (const [key, value] of paramPairs) {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      next.set(key, String(value).trim());
    }
  }
  return next;
}

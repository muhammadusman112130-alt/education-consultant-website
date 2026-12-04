import { useCallback, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import {
  BLOGS_DATA,
  BLOG_CATEGORIES,
  BLOG_SORT_OPTIONS,
  filterAndSortBlogs,
  getFeaturedBlog,
} from '../data/blogs';
import {
  buildCleanSearchParams,
  resolveOptionParam,
  resolveSortParam,
  toFilterSlug,
} from '../utils/filterUtils';
import Container from '../components/Container/Container';
import BlogSearch from '../components/blog/BlogSearch';
import BlogFilters from '../components/blog/BlogFilters';
import FeaturedBlog from '../components/blog/FeaturedBlog';
import BlogCard from '../components/blog/BlogCard';
import BlogCTA from '../components/blog/BlogCTA';
import ActiveFilters from '../components/filters/ActiveFilters';
import SortSelect from '../components/filters/SortSelect';
import EmptyResults from '../components/filters/EmptyResults';
import './Blog.css';

const DEFAULT_CATEGORY = 'All';
const DEFAULT_SORT = 'newest';

function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const category = useMemo(
    () =>
      resolveOptionParam(
        searchParams.get('category'),
        BLOG_CATEGORIES,
        DEFAULT_CATEGORY
      ),
    [searchParams]
  );

  const sortBy = useMemo(
    () =>
      resolveSortParam(
        searchParams.get('sort'),
        BLOG_SORT_OPTIONS,
        DEFAULT_SORT
      ),
    [searchParams]
  );

  const syncParams = useCallback(
    (nextSearch, nextCategory, nextSort) => {
      const next = buildCleanSearchParams([
        ['search', nextSearch],
        [
          'category',
          nextCategory !== DEFAULT_CATEGORY ? toFilterSlug(nextCategory) : '',
        ],
        ['sort', nextSort !== DEFAULT_SORT ? nextSort : ''],
      ]);
      setSearchParams(next, { replace: true });
    },
    [setSearchParams]
  );

  const handleSearchChange = (value) => {
    syncParams(value, category, sortBy);
  };

  const handleCategoryChange = (value) => {
    syncParams(search, value, sortBy);
  };

  const handleSortChange = (value) => {
    syncParams(search, category, value);
  };

  const handleClear = useCallback(() => {
    setSearchParams(sortBy !== DEFAULT_SORT ? { sort: sortBy } : {}, {
      replace: true,
    });
  }, [setSearchParams, sortBy]);

  const isDefaultView =
    !search.trim() && category === DEFAULT_CATEGORY && sortBy === DEFAULT_SORT;
  const featuredBlog = useMemo(() => getFeaturedBlog(BLOGS_DATA), []);

  const filteredBlogs = useMemo(() => {
    return filterAndSortBlogs(BLOGS_DATA, { search, category, sortBy });
  }, [search, category, sortBy]);

  const gridBlogs = useMemo(() => {
    if (isDefaultView && featuredBlog) {
      return filteredBlogs.filter((item) => item.id !== featuredBlog.id);
    }
    return filteredBlogs;
  }, [filteredBlogs, isDefaultView, featuredBlog]);

  const activeChips = useMemo(() => {
    const chips = [];
    if (search.trim()) {
      chips.push({
        key: 'search',
        label: 'Search',
        value: search.trim(),
        onRemove: () => syncParams('', category, sortBy),
      });
    }
    if (category !== DEFAULT_CATEGORY) {
      chips.push({
        key: 'category',
        label: 'Category',
        value: category,
        onRemove: () => syncParams(search, DEFAULT_CATEGORY, sortBy),
      });
    }
    return chips;
  }, [search, category, sortBy, syncParams]);

  const countLabel =
    filteredBlogs.length === 1
      ? '1 Article'
      : `${filteredBlogs.length} Articles`;

  return (
    <div className="blog-page">
      <section className="blog-hero" aria-label="Study Abroad Guide Header">
        <Container>
          <nav className="blog-hero__breadcrumb" aria-label="Breadcrumb">
            <ol className="blog-hero__breadcrumb-list">
              <li>
                <Link to="/" className="blog-hero__breadcrumb-link">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="blog-hero__breadcrumb-sep">
                <ChevronRight size={14} />
              </li>
              <li className="blog-hero__breadcrumb-current" aria-current="page">
                Study Guide
              </li>
            </ol>
          </nav>

          <p className="blog-hero__eyebrow">STUDY ABROAD GUIDE</p>
          <h1 className="blog-hero__title">
            Knowledge for Your{' '}
            <span className="blog-hero__accent">Journey.</span>
          </h1>
          <p className="blog-hero__lead">
            Explore practical guides, application tips, scholarship insights, and
            study abroad advice to help you make informed decisions.
          </p>
        </Container>
      </section>

      <section className="blog-catalog" aria-label="Articles and Study Guides">
        <Container>
          <div className="blog-controls">
            <BlogSearch
              value={search}
              onChange={handleSearchChange}
              onClear={() => handleSearchChange('')}
            />
            <BlogFilters
              selectedCategory={category}
              onCategoryChange={handleCategoryChange}
            />
            <ActiveFilters chips={activeChips} onClearAll={handleClear} />
          </div>

          <div className="blog-results-header">
            <h2 className="blog-results-count" aria-live="polite">
              {countLabel}
            </h2>
            <div className="blog-results-controls">
              <SortSelect
                id="blog-sort-select"
                value={sortBy}
                onChange={handleSortChange}
                options={BLOG_SORT_OPTIONS}
              />
            </div>
          </div>

          {filteredBlogs.length > 0 ? (
            <>
              {isDefaultView && featuredBlog && (
                <FeaturedBlog blog={featuredBlog} />
              )}

              {gridBlogs.length > 0 && (
                <div className="blog-catalog-grid">
                  {gridBlogs.map((blog) => (
                    <BlogCard key={blog.id} blog={blog} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <EmptyResults
              headingLevel="h3"
              title="No articles match your search."
              description="Try another keyword or reset the selected category filter."
              onClear={handleClear}
            />
          )}
        </Container>
      </section>

      <BlogCTA />
    </div>
  );
}

export default Blog;

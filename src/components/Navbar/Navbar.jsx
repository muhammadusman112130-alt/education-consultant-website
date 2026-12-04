import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, GraduationCap, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import Container from '../Container/Container';
import Button from '../Button/Button';
import './Navbar.css';

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      document.addEventListener('mousedown', handlePointerDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isMenuOpen]);

  const headerClasses = [
    'navbar',
    isScrolled ? 'navbar--scrolled' : 'navbar--transparent',
    isMenuOpen ? 'navbar--menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header ref={headerRef} className={headerClasses}>
      <Container className="navbar__inner">
        <Link to="/" className="navbar__brand" aria-label={`${SITE_CONFIG.brandName} Home`}>
          <span className="navbar__brand-icon" aria-hidden="true">
            <GraduationCap size={18} strokeWidth={2.1} />
          </span>
          <span className="navbar__brand-text">{SITE_CONFIG.brandName}</span>
          <span className="navbar__brand-dot" aria-hidden="true" />
        </Link>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__list">
            {SITE_CONFIG.navLinks.map((item) => (
              <li key={item.path} className="navbar__item">
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `navbar__link ${isActive ? 'navbar__link--active' : ''}`.trim()
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <Button
            to={SITE_CONFIG.ctaPath}
            variant="primary"
            size="sm"
            className="navbar__cta"
          >
            {SITE_CONFIG.ctaLabel}
          </Button>

          <button
            ref={toggleRef}
            type="button"
            className="navbar__toggle"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-navigation-drawer"
        className={`navbar__drawer ${isMenuOpen ? 'navbar__drawer--open' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <Container className="navbar__drawer-inner">
          <nav aria-label="Mobile navigation">
            <ul className="navbar__drawer-list">
              {SITE_CONFIG.navLinks.map((item) => (
                <li key={item.path} className="navbar__drawer-item">
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `navbar__drawer-link ${isActive ? 'navbar__drawer-link--active' : ''}`.trim()
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__drawer-footer">
            <Button
              to={SITE_CONFIG.ctaPath}
              variant="primary"
              size="lg"
              className="navbar__drawer-cta"
              onClick={() => setIsMenuOpen(false)}
            >
              {SITE_CONFIG.ctaLabel}
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}

export default Navbar;

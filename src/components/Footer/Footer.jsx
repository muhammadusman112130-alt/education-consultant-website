import { Link } from 'react-router-dom';
import { ArrowRight, Clock, GraduationCap, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { STUDY_DESTINATIONS } from '../../data/destinations';
import Container from '../Container/Container';
import Button from '../Button/Button';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer" aria-label="Site Footer">
      <Container>
        <div className="footer__grid">
          <div className="footer__brand-col">
            <p className="footer__eyebrow">GLOBAL EDUCATION ADVISORY</p>

            <Link
              to="/"
              className="footer__brand"
              aria-label={`${SITE_CONFIG.brandName} Home`}
            >
              <span className="footer__brand-icon" aria-hidden="true">
                <GraduationCap size={19} strokeWidth={2.1} />
              </span>
              <span>{SITE_CONFIG.brandName}</span>
              <span className="footer__brand-dot" aria-hidden="true" />
            </Link>

            <p className="footer__tagline">{SITE_CONFIG.brandTagline}</p>

            <div className="footer__cta-wrap">
              <Button
                to={SITE_CONFIG.ctaPath}
                variant="primary"
                size="sm"
                icon={<ArrowRight size={15} />}
              >
                {SITE_CONFIG.ctaLabel}
              </Button>
            </div>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__links">
              {SITE_CONFIG.footerColumns.explore.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Resources</h3>
            <ul className="footer__links">
              {SITE_CONFIG.footerColumns.resources.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__contact-col">
            <h3 className="footer__heading">Contact</h3>
            <ul className="footer__contact-list">
              <li className="footer__contact-item">
                <Mail size={15} className="footer__contact-icon" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="footer__contact-link"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="footer__contact-item">
                <Phone size={15} className="footer__contact-icon" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </li>
              <li className="footer__contact-item">
                <MapPin size={15} className="footer__contact-icon" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li className="footer__contact-item">
                <Clock size={15} className="footer__contact-icon" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.hours}</span>
              </li>
            </ul>

            <Link to="/contact" className="footer__contact-cta">
              <span>Contact Page</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer__destinations" aria-label="Popular study destinations">
          <span className="footer__destinations-label">Destinations</span>
          <ul className="footer__destinations-list">
            {STUDY_DESTINATIONS.map((country) => (
              <li key={country.id}>
                <Link
                  to={`/countries/${country.slug}`}
                  className="footer__destination-link"
                >
                  {country.shortLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="footer__note">International Education &amp; Admissions Advisory</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;

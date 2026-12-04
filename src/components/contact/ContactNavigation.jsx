import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CONTACT_QUICK_LINKS } from '../../data/contact';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './ContactNavigation.css';

function ContactNavigation() {
  return (
    <section className="contact-nav" aria-label="Quick Navigation">
      <Container>
        <div className="contact-nav__header">
          <SectionHeading
            eyebrow="EXPLORE RESOURCES"
            title="Looking for Something Specific?"
            tone="dark"
          />
        </div>

        <div className="contact-nav__grid">
          {CONTACT_QUICK_LINKS.map((item) => (
            <Link key={item.id} to={item.to} className="contact-nav-card">
              <div>
                <h3 className="contact-nav-card__title">{item.title}</h3>
                <p className="contact-nav-card__desc">{item.description}</p>
              </div>
              <span className="contact-nav-card__cta">
                <span>Explore</span>
                <ArrowRight
                  size={16}
                  className="contact-nav-card__icon"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ContactNavigation;

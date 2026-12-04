import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO_PLACEHOLDERS } from '../../data/contact';
import Container from '../Container/Container';
import './ContactInfo.css';

const ICON_MAP = {
  MapPin,
  Phone,
  Mail,
  Clock,
};

function ContactInfo() {
  return (
    <section className="contact-info" aria-label="Contact Information">
      <Container>
        <div className="contact-info__grid">
          {CONTACT_INFO_PLACEHOLDERS.map((item) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <article key={item.id} className="contact-info-card">
                <span className="contact-info-card__icon" aria-hidden="true">
                  {Icon && <Icon size={20} strokeWidth={1.75} />}
                </span>
                <p className="contact-info-card__label">{item.label}</p>
                <p className="contact-info-card__value">{item.value}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default ContactInfo;

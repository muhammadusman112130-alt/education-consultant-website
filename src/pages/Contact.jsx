import ContactHero from '../components/contact/ContactHero';
import ContactInfo from '../components/contact/ContactInfo';
import ContactForm from '../components/contact/ContactForm';
import ContactNavigation from '../components/contact/ContactNavigation';
import ContactFAQCTA from '../components/contact/ContactFAQCTA';
import ContactCTA from '../components/contact/ContactCTA';

function Contact() {
  return (
    <div className="contact-page">
      <ContactHero />
      <ContactInfo />
      <ContactForm />
      <ContactNavigation />
      <ContactFAQCTA />
      <ContactCTA />
    </div>
  );
}

export default Contact;

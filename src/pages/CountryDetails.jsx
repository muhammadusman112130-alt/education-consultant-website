import { useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getCountryBySlug } from '../data/countries';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Container from '../components/Container/Container';
import Button from '../components/Button/Button';
import CountryHero from '../components/countries/CountryHero';
import CountryInfo from '../components/countries/CountryInfo';
import CountryPrograms from '../components/countries/CountryPrograms';
import CountryScholarships from '../components/countries/CountryScholarships';
import CountryUniversities from '../components/countries/CountryUniversities';
import ConsultationCTA from '../components/home/ConsultationCTA';
import RelatedDestinations from '../components/countries/RelatedDestinations';
import './CountryDetails.css';

function CountryDetails() {
  const { countrySlug } = useParams();
  const country = getCountryBySlug(countrySlug);

  useDocumentTitle(
    country
      ? `${country.name} | Study Destinations`
      : 'Destination Not Found | Study Abroad'
  );

  if (!country) {
    return (
      <div className="country-not-found">
        <section className="country-not-found__hero">
          <Container>
            <p className="country-not-found__eyebrow">DESTINATION NOT FOUND</p>
            <h1 className="country-not-found__title">
              We could not find that study destination.
            </h1>
            <p className="country-not-found__text">
              Explore our active study destinations directory to compare available
              countries, programs, and admission overviews.
            </p>
            <div className="country-not-found__actions">
              <Button
                to="/countries"
                variant="primary"
                size="lg"
                icon={<ArrowLeft size={18} />}
              >
                Back to Study Destinations
              </Button>
            </div>
          </Container>
        </section>
      </div>
    );
  }

  return (
    <div className="country-details">
      <CountryHero country={country} />
      <CountryInfo country={country} />
      <CountryPrograms country={country} />
      <CountryScholarships country={country} />
      <CountryUniversities country={country} />
      <ConsultationCTA
        eyebrow="NEED GUIDANCE?"
        title="Not sure which destination is right for you?"
        description="Tell us about your academic goals and get initial guidance from our education consultants."
      />
      <RelatedDestinations currentSlug={country.slug} />
    </div>
  );
}

export default CountryDetails;

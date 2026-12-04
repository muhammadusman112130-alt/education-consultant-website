import { getRelatedCountries } from '../../data/countries';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import CountryCard from './CountryCard';
import './RelatedDestinations.css';

function RelatedDestinations({ currentSlug }) {
  const related = getRelatedCountries(currentSlug, 3);

  return (
    <section className="related-destinations" aria-label="Explore Other Destinations">
      <Container>
        <div className="related-destinations__header">
          <SectionHeading
            eyebrow="CONTINUE EXPLORING"
            title="Explore Other Destinations"
            tone="dark"
          />
        </div>

        <div className="related-destinations__grid">
          {related.map((country) => (
            <CountryCard key={country.id} country={country} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default RelatedDestinations;

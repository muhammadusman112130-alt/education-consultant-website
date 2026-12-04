import Container from '../components/Container/Container';
import ConsultationHero from '../components/consultation/ConsultationHero';
import ConsultationIntro from '../components/consultation/ConsultationIntro';
import ConsultationForm from '../components/consultation/ConsultationForm';
import ConsultationSidebar from '../components/consultation/ConsultationSidebar';
import ConsultationTrustInfo from '../components/consultation/ConsultationTrustInfo';
import './Consultation.css';

function Consultation() {
  return (
    <div className="consultation-page">
      <ConsultationHero />
      <ConsultationIntro />

      <section className="cons-workspace" aria-label="Consultation Request Form">
        <Container>
          <div className="cons-workspace__grid">
            <div className="cons-workspace__form-col">
              <ConsultationForm />
            </div>

            <div className="cons-workspace__side-col">
              <ConsultationSidebar />
              <ConsultationTrustInfo />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default Consultation;

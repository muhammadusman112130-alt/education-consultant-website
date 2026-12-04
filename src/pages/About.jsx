import AboutHero from '../components/about/AboutHero';
import MissionSection from '../components/about/MissionSection';
import VisionSection from '../components/about/VisionSection';
import WhyChooseUs from '../components/about/WhyChooseUs';
import ApproachSection from '../components/about/ApproachSection';
import AboutProcess from '../components/about/AboutProcess';
import ServicesOverview from '../components/about/ServicesOverview';
import TeamSection from '../components/about/TeamSection';
import TrustSection from '../components/about/TrustSection';
import AboutCTA from '../components/about/AboutCTA';

function About() {
  return (
    <div className="about-page">
      <AboutHero />
      <MissionSection />
      <VisionSection />
      <WhyChooseUs />
      <ApproachSection />
      <AboutProcess />
      <ServicesOverview />
      <TeamSection />
      <TrustSection />
      <AboutCTA />
    </div>
  );
}

export default About;

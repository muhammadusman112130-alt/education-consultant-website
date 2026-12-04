import { Award, CheckCircle2, Home, Sparkles, Wallet } from 'lucide-react';
import Container from '../Container/Container';
import SectionHeading from '../SectionHeading/SectionHeading';
import './ScholarshipBenefits.css';

function ScholarshipBenefits({ scholarship }) {
  const benefitCards = [
    {
      icon: Wallet,
      label: 'Funding Amount / Coverage',
      value: scholarship.amount,
    },
    {
      icon: CheckCircle2,
      label: 'Tuition Coverage',
      value: scholarship.benefits.tuitionCoverage,
    },
    {
      icon: Home,
      label: 'Living Support',
      value: scholarship.benefits.livingSupport,
    },
    {
      icon: Sparkles,
      label: 'Other Benefits',
      value: scholarship.benefits.otherBenefits,
    },
    {
      icon: Award,
      label: 'Scholarship Type',
      value: scholarship.scholarshipType,
    },
  ];

  return (
    <section className="sch-benefits" aria-label="Funding and Benefits">
      <Container>
        <SectionHeading
          eyebrow="FUNDING DETAILS"
          title="Funding & Benefits"
          description="Illustrative coverage breakdown for this demo scholarship listing."
          tone="dark"
        />

        <div className="sch-benefits__grid">
          {benefitCards.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="sch-benefits__card">
                <span className="sch-benefits__icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <p className="sch-benefits__label">{item.label}</p>
                <p className="sch-benefits__value">{item.value}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default ScholarshipBenefits;

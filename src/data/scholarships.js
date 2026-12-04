import { UNIVERSITIES_DATA } from './universities';
import { PROGRAMS_DATA } from './programs';

export const SCHOLARSHIPS_DATA = [
  {
    id: 'sch-uk-bham-merit',
    name: 'Global Postgraduate Merit Bursary (Demo)',
    slug: 'global-postgraduate-merit-bursary',
    university: 'University of Birmingham (Demo)',
    universitySlug: 'university-of-birmingham',
    country: 'United Kingdom',
    countrySlug: 'united-kingdom',
    field: 'Computer Science',
    degreeLevel: "Master's",
    scholarshipType: 'Merit-Based',
    amount: 'Example / Demo Coverage: Partial tuition contribution',
    amountTier: 2,
    coverage: 'Partial Tuition Support (Demo placeholder)',
    eligibility: 'Strong undergraduate honors & unconditional offer holder (demo)',
    deadline: 'Check Official Deadline',
    deadlineOrder: 99,
    popular: true,
    description:
      'Demo scholarship profile illustrating university-administered merit awards for international Master’s applicants entering computing and quantitative disciplines.',
    benefits: {
      fundingAmount: 'Partial tuition fee reduction (illustrative demo placeholder)',
      tuitionCoverage: 'Applied directly toward first-year postgraduate tuition fees (demo)',
      livingSupport: 'Not included in this sample partial award',
      otherBenefits: 'Academic recognition and international scholar orientation (demo)',
    },
    eligibilityDetails: {
      academicRequirements:
        'Equivalent of upper second-class honors Bachelor’s degree or higher (sample criteria).',
      countryEligibility: 'Open to international fee-paying applicants (demo placeholder).',
      otherRequirements:
        'Applicant must hold a conditional or unconditional course offer prior to assessment.',
    },
    requirements: [
      'Official academic transcripts showing strong undergraduate standing',
      'Valid English language proficiency proof meeting course requirements',
      'Personal statement outlining academic goals and computing background',
      'Completed university admission application for an eligible Master’s track',
    ],
    applicationProcess: [
      'Review eligibility criteria and confirm your chosen course qualifies.',
      'Prepare academic transcripts, English test results, and personal statement.',
      'Submit your degree application through the official university portal.',
      'Complete any separate scholarship form before the official institutional deadline.',
      'Await official award notification alongside or after your admission offer.',
    ],
    website: null,
  },
  {
    id: 'sch-uk-bse-leadership',
    name: 'London Graduate Leadership Award (Demo)',
    slug: 'london-graduate-leadership-award',
    university: 'Bloomsbury School of Economics (Demo)',
    universitySlug: 'bloomsbury-school-of-economics',
    country: 'United Kingdom',
    countrySlug: 'united-kingdom',
    field: 'Artificial Intelligence',
    degreeLevel: "Master's",
    scholarshipType: 'Partially Funded',
    amount: 'Example / Demo Coverage: Tuition & partial stipend',
    amountTier: 3,
    coverage: 'Partial Tuition & Study Allowance (Demo)',
    eligibility: 'Demonstrated quantitative strength and leadership impact (demo)',
    deadline: 'Sample Cycle: Spring / Autumn Intake (Verify Official Portal)',
    deadlineOrder: 2,
    popular: true,
    description:
      'Sample graduate award supporting international Master’s students pursuing applied artificial intelligence, economics, and technology governance in London.',
    benefits: {
      fundingAmount: 'Substantial partial tuition waiver (demo placeholder)',
      tuitionCoverage: 'Covers a defined portion of one-year postgraduate tuition (demo)',
      livingSupport: 'Optional partial living allowance depending on need assessment (demo)',
      otherBenefits: 'Leadership seminars and alumni networking access (sample)',
    },
    eligibilityDetails: {
      academicRequirements: 'Strong quantitative undergraduate record (sample criteria).',
      countryEligibility: 'International applicants from eligible partner regions (demo).',
      otherRequirements: 'Leadership essay and two academic or professional references.',
    },
    requirements: [
      'Bachelor’s degree transcripts in quantitative or technical discipline',
      'Two signed academic or professional recommendation letters',
      'Leadership and career-impact statement',
      'English proficiency score meeting London graduate entry standards',
    ],
    applicationProcess: [
      'Review eligibility requirements and verify current intake availability.',
      'Gather transcripts, two references, and leadership statement.',
      'Submit your Master’s program application and scholarship dossier.',
      'Attend an online scholarship interview if shortlisted.',
      'Confirm acceptance terms before the official deadline.',
    ],
    website: null,
  },
  {
    id: 'sch-uk-need-support',
    name: 'Bloomsbury International Access Grant (Demo)',
    slug: 'bloomsbury-international-access-grant',
    university: 'Bloomsbury School of Economics (Demo)',
    universitySlug: 'bloomsbury-school-of-economics',
    country: 'United Kingdom',
    countrySlug: 'united-kingdom',
    field: 'Business',
    degreeLevel: "Bachelor's",
    scholarshipType: 'Need-Based',
    amount: 'Example / Demo Coverage: Financial-need tuition assistance',
    amountTier: 2,
    coverage: 'Need-Based Tuition Assistance (Demo)',
    eligibility: 'Documented financial need and strong secondary academic record (demo)',
    deadline: 'Check Official Deadline',
    deadlineOrder: 99,
    popular: false,
    description:
      'Illustrative need-based undergraduate award aimed at widening international access to finance and economics study in the United Kingdom.',
    benefits: {
      fundingAmount: 'Assessed tuition support based on documented need (demo placeholder)',
      tuitionCoverage: 'Partial annual fee reduction across undergraduate study (demo)',
      livingSupport: 'Accommodation support considered in select cases (demo)',
      otherBenefits: 'Dedicated academic advising and transition support',
    },
    eligibilityDetails: {
      academicRequirements: 'High secondary school standing (A-Levels, IB, or equivalent).',
      countryEligibility: 'International undergraduate applicants (demo placeholder).',
      otherRequirements: 'Verified household financial documentation.',
    },
    requirements: [
      'Secondary academic transcripts and predicted/final grades',
      'Financial need assessment form and supporting statements',
      'Personal statement and school referee endorsement',
      'English language qualification',
    ],
    applicationProcess: [
      'Review financial-need eligibility guidelines on the official portal.',
      'Prepare academic and financial supporting documents.',
      'Submit your undergraduate admission application first.',
      'Complete the need-based aid supplement before the stated deadline.',
      'Await official funding assessment outcome.',
    ],
    website: null,
  },
  {
    id: 'sch-ca-ontario-entrance',
    name: 'Ontario International Entrance Award (Demo)',
    slug: 'ontario-international-entrance-award',
    university: 'Northbridge University of Toronto (Demo)',
    universitySlug: 'northbridge-university-of-toronto',
    country: 'Canada',
    countrySlug: 'canada',
    field: 'Computer Science',
    degreeLevel: "Bachelor's",
    scholarshipType: 'Merit-Based',
    amount: 'Example / Demo Coverage: First-year entrance merit credit',
    amountTier: 2,
    coverage: 'Entrance Tuition Credit (Demo)',
    eligibility: 'Top secondary academic average upon undergraduate admission (demo)',
    deadline: 'Sample Cycle: Winter / Early Spring Review (Verify Official Portal)',
    deadlineOrder: 1,
    popular: true,
    description:
      'Demo entrance award modeling automatic merit consideration for high-achieving international high school graduates entering Canadian computing programs.',
    benefits: {
      fundingAmount: 'One-time or renewable entrance tuition credit (demo placeholder)',
      tuitionCoverage: 'Applied directly to first-year undergraduate tuition account (demo)',
      livingSupport: 'Not included in standard entrance tier',
      otherBenefits: 'Invitation to undergraduate honors research orientation',
    },
    eligibilityDetails: {
      academicRequirements: 'Minimum 88%+ equivalent secondary average (sample threshold).',
      countryEligibility: 'International visa students entering first year directly from high school.',
      otherRequirements: 'Full-time enrollment in an eligible Bachelor’s program.',
    },
    requirements: [
      'Completed undergraduate admission application before early consideration date',
      'Official secondary school transcripts with senior mathematics grades',
      'Approved English language test where required',
    ],
    applicationProcess: [
      'Confirm whether automatic consideration applies or if a profile is required.',
      'Prepare senior secondary transcripts and language scores.',
      'Submit your university admission application early.',
      'Upload any supplementary scholarship forms before the official deadline.',
      'Review entrance award details in your admission offer letter.',
    ],
    website: null,
  },
  {
    id: 'sch-ca-ai-fellowship',
    name: 'Canadian AI Graduate Fellowship (Demo)',
    slug: 'canadian-ai-graduate-fellowship',
    university: 'Northbridge University of Toronto (Demo)',
    universitySlug: 'northbridge-university-of-toronto',
    country: 'Canada',
    countrySlug: 'canada',
    field: 'Artificial Intelligence',
    degreeLevel: 'PhD',
    scholarshipType: 'Fully Funded',
    amount: 'Example / Demo Coverage: Full tuition + research stipend',
    amountTier: 4,
    coverage: 'Full Tuition & Annual Research Stipend (Demo)',
    eligibility: 'Admitted doctoral candidates in machine learning and AI labs (demo)',
    deadline: 'Sample Cycle: Autumn Application Window (Verify Official Portal)',
    deadlineOrder: 3,
    popular: true,
    description:
      'Illustrative doctoral funding package combining tuition coverage, research assistantship compensation, and teaching fellowship opportunities in Canada.',
    benefits: {
      fundingAmount: 'Full tuition coverage plus annual living stipend (demo placeholder)',
      tuitionCoverage: 'Covers standard doctoral tuition fees during funded years (demo)',
      livingSupport: 'Monthly research/teaching assistantship stipend (demo)',
      otherBenefits: 'Conference travel allowance and lab computing resources (sample)',
    },
    eligibilityDetails: {
      academicRequirements: 'Accredited Master’s degree with strong research output (sample).',
      countryEligibility: 'Open to domestic and international doctoral applicants (demo).',
      otherRequirements: 'Faculty supervisor alignment and research proposal.',
    },
    requirements: [
      'Bachelor’s and Master’s academic transcripts',
      'Detailed research statement and CV',
      'Three academic reference letters',
      'English proficiency score where applicable',
    ],
    applicationProcess: [
      'Review departmental doctoral funding guidelines and faculty research areas.',
      'Prepare your research proposal, CV, and academic transcripts.',
      'Submit the graduate admission application (funding often reviewed concurrently).',
      'Participate in faculty research interviews if invited.',
      'Verify final funding package terms in the official offer letter.',
    ],
    website: null,
  },
  {
    id: 'sch-ca-pcr-datascience',
    name: 'Pacific Data Science Merit Grant (Demo)',
    slug: 'pacific-data-science-merit-grant',
    university: 'Pacific Coast Research University (Demo)',
    universitySlug: 'pacific-coast-research-university',
    country: 'Canada',
    countrySlug: 'canada',
    field: 'Data Science',
    degreeLevel: "Master's",
    scholarshipType: 'Tuition Support',
    amount: 'Example / Demo Coverage: Partial Master’s tuition support',
    amountTier: 2,
    coverage: 'Partial Tuition Waiver (Demo)',
    eligibility: 'Strong quantitative undergraduate degree in math, stats, or CS (demo)',
    deadline: 'Check Official Deadline',
    deadlineOrder: 99,
    popular: false,
    description:
      'Sample tuition-support award for international students entering professional data science Master’s programs on Canada’s Pacific coast.',
    benefits: {
      fundingAmount: 'Partial tuition reduction (demo placeholder)',
      tuitionCoverage: 'Credited across program terms toward tuition fees (demo)',
      livingSupport: 'Living costs remain self-funded',
      otherBenefits: 'Access to industry capstone mentorship',
    },
    eligibilityDetails: {
      academicRequirements: 'Bachelor’s degree with linear algebra, calculus, and programming.',
      countryEligibility: 'International graduate applicants (demo).',
      otherRequirements: 'Statement of intent demonstrating analytical impact.',
    },
    requirements: [
      'Official undergraduate transcripts',
      'Statement of purpose and quantitative resume',
      'Two professional or academic references',
      'English language proficiency test',
    ],
    applicationProcess: [
      'Review program and scholarship eligibility criteria.',
      'Prepare transcripts and quantitative portfolio/resume.',
      'Apply to the Master of Data Science program.',
      'Submit the supplemental funding essay if requested.',
      'Await official admissions and award decision.',
    ],
    website: null,
  },
  {
    id: 'sch-au-sydney-medical',
    name: 'Sydney Health Sciences Bursary (Demo)',
    slug: 'sydney-health-sciences-bursary',
    university: 'Pacific Sandstone University (Demo)',
    universitySlug: 'pacific-sandstone-university',
    country: 'Australia',
    countrySlug: 'australia',
    field: 'Medicine',
    degreeLevel: "Bachelor's",
    scholarshipType: 'Tuition Support',
    amount: 'Example / Demo Coverage: Annual tuition percentage offset',
    amountTier: 2,
    coverage: 'Partial Tuition Support (Demo)',
    eligibility: 'High science academic average for incoming undergraduates (demo)',
    deadline: 'Sample Cycle: Semester 1 / Semester 2 (Verify Official Portal)',
    deadlineOrder: 4,
    popular: true,
    description:
      'Demo undergraduate bursary modeling faculty-level fee support for international students beginning medical and biomedical science degrees in Sydney.',
    benefits: {
      fundingAmount: 'Partial annual tuition fee offset (demo placeholder)',
      tuitionCoverage: 'Applied to undergraduate tuition each enrolled semester (demo)',
      livingSupport: 'OSHC and living costs remain student responsibility',
      otherBenefits: 'Mentoring within the Faculty of Health Sciences',
    },
    eligibilityDetails: {
      academicRequirements: 'Equivalent Year 12 qualification with biology and chemistry.',
      countryEligibility: 'Full-fee international undergraduate students (demo).',
      otherRequirements: 'Must maintain satisfactory academic progression.',
    },
    requirements: [
      'Certified secondary school transcripts',
      'English language proficiency (IELTS / PTE Academic)',
      'Statement of motivation for biomedical study',
    ],
    applicationProcess: [
      'Review faculty scholarship eligibility rules.',
      'Prepare certified academic and English documents.',
      'Submit your undergraduate course application.',
      'Complete any required scholarship personal statement.',
      'Receive award confirmation with your letter of offer.',
    ],
    website: null,
  },
  {
    id: 'sch-au-melbourne-eng',
    name: 'Melbourne Engineering Innovation Award (Demo)',
    slug: 'melbourne-engineering-innovation-award',
    university: 'Yarra Valley University (Demo)',
    universitySlug: 'yarra-valley-university',
    country: 'Australia',
    countrySlug: 'australia',
    field: 'Engineering',
    degreeLevel: "Master's",
    scholarshipType: 'Partially Funded',
    amount: 'Example / Demo Coverage: Tuition discount + project grant',
    amountTier: 3,
    coverage: 'Partial Tuition & Capstone Support (Demo)',
    eligibility: 'Accredited engineering Bachelor’s with strong GPA (demo)',
    deadline: 'Check Official Deadline',
    deadlineOrder: 99,
    popular: false,
    description:
      'Sample postgraduate engineering award supporting international candidates specializing in sustainable infrastructure, analytics, and civil systems in Melbourne.',
    benefits: {
      fundingAmount: 'Partial tuition reduction plus project material allowance (demo)',
      tuitionCoverage: 'Percentage tuition offset for standard course duration (demo)',
      livingSupport: 'Not included',
      otherBenefits: 'Industry capstone networking sessions',
    },
    eligibilityDetails: {
      academicRequirements: 'Four-year engineering or quantitative Bachelor’s degree (sample).',
      countryEligibility: 'International coursework Master’s applicants.',
      otherRequirements: 'Unconditional offer and full-time study commitment.',
    },
    requirements: [
      'Undergraduate engineering transcripts and degree certificate',
      'CV highlighting technical projects',
      'English language proficiency documentation',
    ],
    applicationProcess: [
      'Review eligibility criteria on the official university page.',
      'Prepare degree transcripts and technical CV.',
      'Apply for admission to an eligible engineering Master’s degree.',
      'Submit scholarship form before the official round deadline.',
      'Await official funding confirmation.',
    ],
    website: null,
  },
  {
    id: 'sch-de-bavaria-stem',
    name: 'Bavaria STEM Excellence Stipend (Demo)',
    slug: 'bavaria-stem-excellence-stipend',
    university: 'Bavaria Institute of Technology (Demo)',
    universitySlug: 'bavaria-institute-of-technology',
    country: 'Germany',
    countrySlug: 'germany',
    field: 'Engineering',
    degreeLevel: "Master's",
    scholarshipType: 'Partially Funded',
    amount: 'Example / Demo Coverage: Monthly living stipend',
    amountTier: 3,
    coverage: 'Monthly Living Stipend (Demo)',
    eligibility: 'Top undergraduate GPA and admission to German STEM Master’s (demo)',
    deadline: 'Sample Cycle: Winter / Summer Semester (Verify Official Portal)',
    deadlineOrder: 2,
    popular: true,
    description:
      'Demo living-stipend model for high-achieving international Master’s students studying robotics and engineering at low-fee German public universities.',
    benefits: {
      fundingAmount: 'Monthly living allowance for standard Master’s semesters (demo)',
      tuitionCoverage: 'Pairs with low/zero public university tuition models (demo)',
      livingSupport: 'Intended to offset rent, health insurance, and study expenses',
      otherBenefits: 'Academic seminars and German language workshop access',
    },
    eligibilityDetails: {
      academicRequirements: 'Strong Bachelor’s degree in mechanical, electrical, or CS fields.',
      countryEligibility: 'International applicants residing outside Germany at application.',
      otherRequirements: 'Motivation letter and relevant technical project background.',
    },
    requirements: [
      'Certified Bachelor’s transcripts and module descriptions',
      'Motivation letter and academic CV',
      'Two letters of recommendation',
      'English or German proficiency certificate',
    ],
    applicationProcess: [
      'Review official stipend eligibility and regional requirements.',
      'Prepare certified transcripts, CV, and recommendation letters.',
      'Apply to the German university program and stipend concurrently.',
      'Complete any required interviews or credential checks (e.g., APS).',
      'Verify official selection result prior to visa application.',
    ],
    website: null,
  },
  {
    id: 'sch-de-berlin-law',
    name: 'Berlin European Law Fellowship (Demo)',
    slug: 'berlin-european-law-fellowship',
    university: 'Spree Research University (Demo)',
    universitySlug: 'spree-research-university',
    country: 'Germany',
    countrySlug: 'germany',
    field: 'Law',
    degreeLevel: "Master's",
    scholarshipType: 'Merit-Based',
    amount: 'Example / Demo Coverage: Partial LLM fee waiver',
    amountTier: 2,
    coverage: 'Partial LLM Fee Waiver (Demo)',
    eligibility: 'First law degree (LLB) with outstanding academic ranking (demo)',
    deadline: 'Check Official Deadline',
    deadlineOrder: 99,
    popular: false,
    description:
      'Sample merit-based fellowship supporting international legal graduates pursuing comparative European, digital governance, and arbitration LLM study in Berlin.',
    benefits: {
      fundingAmount: 'Partial LLM program fee waiver (demo placeholder)',
      tuitionCoverage: 'Reduces specialized postgraduate law tuition (demo)',
      livingSupport: 'Additional living stipends must be sourced separately',
      otherBenefits: 'Moot court and legal symposium participation',
    },
    eligibilityDetails: {
      academicRequirements: 'Accredited LLB or equivalent legal qualification (sample).',
      countryEligibility: 'Open to international legal graduates (demo).',
      otherRequirements: 'Demonstrated interest in European or international law.',
    },
    requirements: [
      'Law school transcripts and degree diploma',
      'Statement of legal research interest',
      'Two academic or legal employer references',
      'High-level English proficiency proof',
    ],
    applicationProcess: [
      'Review LLM scholarship eligibility on the official faculty site.',
      'Prepare law transcripts, CV, and legal motivation letter.',
      'Submit your LLM application and scholarship request together.',
      'Await faculty committee evaluation.',
      'Confirm enrollment by the official deadline.',
    ],
    website: null,
  },
  {
    id: 'sch-de-phd-research',
    name: 'German Doctoral Research Fellowship (Demo)',
    slug: 'german-doctoral-research-fellowship',
    university: 'Bavaria Institute of Technology (Demo)',
    universitySlug: 'bavaria-institute-of-technology',
    country: 'Germany',
    countrySlug: 'germany',
    field: 'Artificial Intelligence',
    degreeLevel: 'PhD',
    scholarshipType: 'Fully Funded',
    amount: 'Example / Demo Coverage: Full doctoral stipend + research budget',
    amountTier: 4,
    coverage: 'Full Doctoral Living & Research Stipend (Demo)',
    eligibility: 'Master’s graduates with supervisor acceptance in AI/STEM (demo)',
    deadline: 'Check Official Deadline',
    deadlineOrder: 99,
    popular: true,
    description:
      'Illustrative fully funded doctoral grant modeling national and institutional fellowships for international PhD researchers in Germany.',
    benefits: {
      fundingAmount: 'Monthly doctoral stipend plus research travel allowance (demo)',
      tuitionCoverage: 'German public doctoral tracks typically carry minimal semester fees',
      livingSupport: 'Full living allowance for funded doctoral period (demo)',
      otherBenefits: 'German language course support and family allowance options (sample)',
    },
    eligibilityDetails: {
      academicRequirements: 'Research-oriented Master’s degree in relevant field.',
      countryEligibility: 'International doctoral candidates (demo).',
      otherRequirements: 'Confirmed supervision agreement from a host professor.',
    },
    requirements: [
      'Detailed doctoral research proposal',
      'Master’s thesis abstract and academic transcripts',
      'Host professor invitation / supervision letter',
      'Academic references and publication list if available',
    ],
    applicationProcess: [
      'Identify a research supervisor and confirm project alignment.',
      'Prepare your research proposal and academic credentials.',
      'Submit the fellowship application before the official intake window.',
      'Complete selection panel review if shortlisted.',
      'Verify funding contract terms prior to relocation.',
    ],
    website: null,
  },
  {
    id: 'sch-us-ne-presidential',
    name: 'New England Presidential Merit Grant (Demo)',
    slug: 'new-england-presidential-merit-grant',
    university: 'Cambridge Bay University (Demo)',
    universitySlug: 'cambridge-bay-university',
    country: 'United States',
    countrySlug: 'united-states',
    field: 'Computer Science',
    degreeLevel: "Bachelor's",
    scholarshipType: 'Merit-Based',
    amount: 'Example / Demo Coverage: Multi-year partial to full tuition',
    amountTier: 3,
    coverage: 'Renewable Undergraduate Tuition Award (Demo)',
    eligibility: 'Holistic academic distinction and leadership profile (demo)',
    deadline: 'Sample Cycle: Early / Regular Admission Round (Verify Official Portal)',
    deadlineOrder: 1,
    popular: true,
    description:
      'Sample US institutional merit scholarship recognizing exceptional incoming international undergraduates across computing, engineering, and sciences.',
    benefits: {
      fundingAmount: 'Substantial renewable annual tuition award (demo placeholder)',
      tuitionCoverage: 'Applied across up to four years of undergraduate study (demo)',
      livingSupport: 'Room and board typically separate unless need-based aid applies',
      otherBenefits: 'Faculty mentorship and honors research funding',
    },
    eligibilityDetails: {
      academicRequirements: 'Outstanding secondary academic transcript and rigor (sample).',
      countryEligibility: 'International first-year undergraduate applicants (demo).',
      otherRequirements: 'Continuous full-time enrollment and GPA maintenance.',
    },
    requirements: [
      'Official secondary transcripts and school report',
      'Admission essays and counselor/teacher recommendations',
      'English proficiency test (TOEFL / IELTS)',
    ],
    applicationProcess: [
      'Check whether merit consideration is automatic or requires a separate essay.',
      'Prepare transcripts, recommendations, and personal essays.',
      'Submit your undergraduate application before the priority deadline.',
      'Complete any finalist interviews if requested.',
      'Review award terms in your official US admission letter.',
    ],
    website: null,
  },
  {
    id: 'sch-us-mba-fellowship',
    name: 'Global Executive MBA Fellowship (Demo)',
    slug: 'global-executive-mba-fellowship',
    university: 'Cambridge Bay University (Demo)',
    universitySlug: 'cambridge-bay-university',
    country: 'United States',
    countrySlug: 'united-states',
    field: 'Business',
    degreeLevel: "Master's",
    scholarshipType: 'Partially Funded',
    amount: 'Example / Demo Coverage: Significant MBA tuition fellowship',
    amountTier: 3,
    coverage: 'Partial MBA Tuition Fellowship (Demo)',
    eligibility: 'Admitted MBA candidates with strong career trajectory (demo)',
    deadline: 'Sample Cycle: Round 1 / Round 2 (Verify Official Portal)',
    deadlineOrder: 2,
    popular: false,
    description:
      'Illustrative US business school fellowship highlighting merit and leadership support for international MBA applicants.',
    benefits: {
      fundingAmount: 'Partial tuition fellowship across two-year MBA (demo)',
      tuitionCoverage: 'Reduces annual MBA tuition obligations (demo)',
      livingSupport: 'Living costs self-funded or loan-supported',
      otherBenefits: 'Executive coaching and global alumni network access',
    },
    eligibilityDetails: {
      academicRequirements: 'Accredited Bachelor’s degree plus professional work experience.',
      countryEligibility: 'International full-time MBA applicants (demo).',
      otherRequirements: 'Strong admissions interview and leadership essays.',
    },
    requirements: [
      'Undergraduate transcripts and professional resume',
      'MBA application essays and two professional references',
      'GMAT/GRE score and English test where required',
    ],
    applicationProcess: [
      'Review business school fellowship rounds and criteria.',
      'Prepare essays, resume, and standardized test scores.',
      'Submit MBA application in Round 1 or Round 2 for peak consideration.',
      'Complete admissions interview.',
      'Receive fellowship decision alongside admission offer.',
    ],
    website: null,
  },
  {
    id: 'sch-us-education-impact',
    name: 'Educators Global Impact Grant (Demo)',
    slug: 'educators-global-impact-grant',
    university: 'Hudson Valley College (Demo)',
    universitySlug: 'hudson-valley-college',
    country: 'United States',
    countrySlug: 'united-states',
    field: 'Education',
    degreeLevel: "Master's",
    scholarshipType: 'Need-Based',
    amount: 'Example / Demo Coverage: Need- & mission-based tuition grant',
    amountTier: 2,
    coverage: 'Partial Graduate Tuition Grant (Demo)',
    eligibility: 'Commitment to international education & documented need (demo)',
    deadline: 'Check Official Deadline',
    deadlineOrder: 99,
    popular: false,
    description:
      'Demo graduate grant supporting aspiring curriculum designers, teachers, and education policy specialists studying in New York.',
    benefits: {
      fundingAmount: 'Partial tuition assistance based on financial need and mission (demo)',
      tuitionCoverage: 'Applied per semester of graduate enrollment (demo)',
      livingSupport: 'Not included',
      otherBenefits: 'Practicum placement support across educational organizations',
    },
    eligibilityDetails: {
      academicRequirements: 'Bachelor’s degree with strong academic and teaching interest.',
      countryEligibility: 'Open to international MA Education applicants (demo).',
      otherRequirements: 'Statement of educational impact and financial aid form.',
    },
    requirements: [
      'Undergraduate transcripts and statement of purpose',
      'Financial aid supplement and CV',
      'Two professional or academic letters of recommendation',
    ],
    applicationProcess: [
      'Review graduate school financial aid requirements.',
      'Prepare academic records and financial supplement.',
      'Submit MA Education application and aid form together.',
      'Await official financial aid notification.',
    ],
    website: null,
  },
  {
    id: 'sch-it-milan-design',
    name: 'Milan Design Merit Waiver (Demo)',
    slug: 'milan-design-merit-waiver',
    university: 'Lombardy Polytechnic & Design (Demo)',
    universitySlug: 'lombardy-polytechnic-design',
    country: 'Italy',
    countrySlug: 'italy',
    field: 'Arts & Design',
    degreeLevel: "Master's",
    scholarshipType: 'Fully Funded',
    amount: 'Example / Demo Coverage: Full fee waiver + housing/living allowance',
    amountTier: 4,
    coverage: 'Full Fee Waiver & Living Stipend (Demo)',
    eligibility: 'Exceptional design portfolio and strong undergraduate GPA (demo)',
    deadline: 'Sample Cycle: Early Spring Selection (Verify Official Portal)',
    deadlineOrder: 1,
    popular: true,
    description:
      'Demo Italian merit scholarship modeling full tuition-waiver and accommodation grants for top international industrial and spatial design students.',
    benefits: {
      fundingAmount: 'Full public tuition waiver plus accommodation/living stipend (demo)',
      tuitionCoverage: 'Covers standard two-year MSc design tuition fees (demo)',
      livingSupport: 'Campus housing or monthly allowance in Milan (demo placeholder)',
      otherBenefits: 'Exhibition and studio workshop material support',
    },
    eligibilityDetails: {
      academicRequirements: 'Accredited design/architecture Bachelor’s with high GPA.',
      countryEligibility: 'Non-EU and international Master’s applicants (demo).',
      otherRequirements: 'Outstanding curated portfolio submission.',
    },
    requirements: [
      'Curated PDF design portfolio',
      'Undergraduate transcripts and motivation letter',
      'English B2+ language certification',
    ],
    applicationProcess: [
      'Verify official early selection window for design scholarships.',
      'Prepare your curated portfolio and academic transcripts.',
      'Apply during the early international intake round.',
      'Complete Universitaly pre-enrollment if admitted.',
      'Confirm scholarship acceptance before the official deadline.',
    ],
    website: null,
  },
  {
    id: 'sch-it-bologna-med',
    name: 'Emilia Regional Medical Study Grant (Demo)',
    slug: 'emilia-regional-medical-study-grant',
    university: 'Emilia Heritage University (Demo)',
    universitySlug: 'emilia-heritage-university',
    country: 'Italy',
    countrySlug: 'italy',
    field: 'Medicine',
    degreeLevel: "Bachelor's",
    scholarshipType: 'Need-Based',
    amount: 'Example / Demo Coverage: Fee exemption + regional living grant',
    amountTier: 3,
    coverage: 'Tuition Exemption & Living Allowance (Demo)',
    eligibility: 'Admitted students meeting regional financial-need brackets (demo)',
    deadline: 'Check Official Deadline',
    deadlineOrder: 99,
    popular: false,
    description:
      'Illustrative Italian regional DSU-style support model offering tuition exemption, meal subsidies, and living assistance for eligible medical students.',
    benefits: {
      fundingAmount: 'Tuition exemption plus tiered regional allowance (demo)',
      tuitionCoverage: 'Full exemption from standard public university fees (demo)',
      livingSupport: 'Subsidized canteen access and housing/stipend support (demo)',
      otherBenefits: 'Academic progression renewal options',
    },
    eligibilityDetails: {
      academicRequirements: 'Admission to English-taught medical degree (IMAT entry).',
      countryEligibility: 'EU and non-EU students meeting verified income thresholds.',
      otherRequirements: 'Legalized/translated household income & asset documents.',
    },
    requirements: [
      'University admission or pre-enrollment confirmation',
      'Verified family income and property documentation',
      'Minimum academic credits earned for renewal years',
    ],
    applicationProcess: [
      'Review regional student aid guidelines and required legalization steps.',
      'Prepare certified household financial documents early.',
      'Submit regional scholarship application within the summer window.',
      'Verify provisional and final regional ranking lists.',
    ],
    website: null,
  },
  {
    id: 'sch-fr-paris-mim',
    name: 'Paris Excellence Merit Scholarship (Demo)',
    slug: 'paris-excellence-merit-scholarship',
    university: 'Paris School of Global Management (Demo)',
    universitySlug: 'paris-school-of-global-management',
    country: 'France',
    countrySlug: 'france',
    field: 'Business',
    degreeLevel: "Master's",
    scholarshipType: 'Tuition Support',
    amount: 'Example / Demo Coverage: Partial Grande École tuition waiver',
    amountTier: 2,
    coverage: 'Partial Tuition Fee Waiver (Demo)',
    eligibility: 'Strong GMAT/GRE, GPA, and admissions interview performance (demo)',
    deadline: 'Sample Cycle: Round 1–3 Admission Deadlines (Verify Official Portal)',
    deadlineOrder: 3,
    popular: true,
    description:
      'Sample French business school award illustrating merit-based tuition waivers for international candidates joining Master in Management programs in Paris.',
    benefits: {
      fundingAmount: 'Partial tuition fee reduction (demo placeholder)',
      tuitionCoverage: 'Deducted directly from Grande École tuition installments (demo)',
      livingSupport: 'Living expenses remain self-funded',
      otherBenefits: 'Career services and corporate mentorship access',
    },
    eligibilityDetails: {
      academicRequirements: 'Strong undergraduate record across any field (sample).',
      countryEligibility: 'International applicants to English-taught MiM/MSc programs.',
      otherRequirements: 'Admissions interview performance.',
    },
    requirements: [
      'Undergraduate transcripts and CV',
      'Personal essays and two references',
      'GMAT/GRE and English test scores where requested',
    ],
    applicationProcess: [
      'Review institutional scholarship guidelines prior to applying.',
      'Prepare your academic dossier and test scores.',
      'Submit your MiM application in an early round.',
      'Complete the admissions interview.',
      'Check scholarship award confirmation in your offer letter.',
    ],
    website: null,
  },
  {
    id: 'sch-nl-delft-eng',
    name: 'Delft Engineering Excellence Award (Demo)',
    slug: 'delft-engineering-excellence-award',
    university: 'Delft Canal Polytechnic (Demo)',
    universitySlug: 'delft-canal-polytechnic',
    country: 'Netherlands',
    countrySlug: 'netherlands',
    field: 'Engineering',
    degreeLevel: "Master's",
    scholarshipType: 'Fully Funded',
    amount: 'Example / Demo Coverage: Full tuition + living contribution',
    amountTier: 4,
    coverage: 'Full Tuition Waiver & Living Contribution (Demo)',
    eligibility: 'Top-percentile non-EU engineering Bachelor’s graduates (demo)',
    deadline: 'Sample Cycle: Early Winter Priority Window (Verify Official Portal)',
    deadlineOrder: 1,
    popular: true,
    description:
      'Demo Dutch excellence scholarship modeling full non-EU tuition coverage and living support for outstanding Master’s candidates in engineering.',
    benefits: {
      fundingAmount: 'Full non-EU MSc tuition waiver plus living contribution (demo)',
      tuitionCoverage: 'Covers full two-year institutional tuition fees (demo)',
      livingSupport: 'Contribution toward housing and living costs in Delft (demo)',
      otherBenefits: 'Membership in university international honors community',
    },
    eligibilityDetails: {
      academicRequirements: 'Cumulative GPA among top graduating engineering students (sample).',
      countryEligibility: 'Non-EU/EEA international MSc applicants (demo).',
      otherRequirements: 'Must submit complete MSc application before early priority cutoff.',
    },
    requirements: [
      'Certified engineering Bachelor’s transcripts and course syllabi',
      'Motivation letter and two academic references',
      'IELTS Academic / TOEFL iBT meeting Dutch requirements',
    ],
    applicationProcess: [
      'Check exact early scholarship deadline on the official Dutch university site.',
      'Prepare full MSc application documents including syllabi.',
      'Submit Studielink and institutional portal application together.',
      'Indicate scholarship interest within the portal before the priority cutoff.',
      'Await official selection outcome in spring.',
    ],
    website: null,
  },
];

// Preserved export for Home page ScholarshipSection
export const SCHOLARSHIPS = SCHOLARSHIPS_DATA.slice(0, 3).map((item) => ({
  id: item.id,
  slug: item.slug,
  name: item.name,
  institution: `${item.country} — ${item.university}`,
  description: item.description,
  eligibility: item.eligibility,
  deadline: item.deadline,
  isPlaceholder: true,
}));

export const COUNTRY_OPTION_MAP = {
  UK: 'United Kingdom',
  USA: 'United States',
};

export const SCHOLARSHIP_FILTER_OPTIONS = {
  countries: [
    'All Countries',
    'UK',
    'Canada',
    'Australia',
    'Germany',
    'USA',
    'Italy',
    'France',
    'Netherlands',
  ],
  degreeLevels: ['All Levels', "Bachelor's", "Master's", 'PhD'],
  fields: [
    'All Fields',
    'Computer Science',
    'Artificial Intelligence',
    'Data Science',
    'Engineering',
    'Business',
    'Medicine',
    'Law',
    'Arts & Design',
    'Education',
  ],
  scholarshipTypes: [
    'All Types',
    'Fully Funded',
    'Partially Funded',
    'Tuition Support',
    'Merit-Based',
    'Need-Based',
  ],
  universities: [
    'All Universities',
    ...UNIVERSITIES_DATA.map((u) => u.name).sort(),
  ],
  sortOptions: [
    { value: 'recommended', label: 'Relevance' },
    { value: 'name-asc', label: 'Name A–Z' },
    { value: 'name-desc', label: 'Name Z–A' },
    { value: 'country-asc', label: 'Country A–Z' },
    { value: 'deadline', label: 'Deadline' },
    { value: 'amount', label: 'Scholarship Amount' },
  ],
};

/**
 * Pure frontend filtering and sorting helper structured for future GET /api/scholarships integration.
 */
export function filterAndSortScholarships(
  scholarships,
  {
    search = '',
    country = 'All Countries',
    degreeLevel = 'All Levels',
    field = 'All Fields',
    scholarshipType = 'All Types',
    university = 'All Universities',
    sortBy = 'recommended',
  }
) {
  const query = search.trim().toLowerCase();
  const resolvedCountry = COUNTRY_OPTION_MAP[country] || country;

  const filtered = scholarships.filter((item) => {
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.university.toLowerCase().includes(query) ||
      item.country.toLowerCase().includes(query) ||
      item.field.toLowerCase().includes(query);

    const matchesCountry =
      country === 'All Countries' || item.country === resolvedCountry;

    const matchesLevel =
      degreeLevel === 'All Levels' || item.degreeLevel === degreeLevel;

    const matchesField = field === 'All Fields' || item.field === field;

    const matchesType =
      scholarshipType === 'All Types' ||
      item.scholarshipType === scholarshipType;

    const matchesUniversity =
      university === 'All Universities' || item.university === university;

    return (
      matchesSearch &&
      matchesCountry &&
      matchesLevel &&
      matchesField &&
      matchesType &&
      matchesUniversity
    );
  });

  const sorted = [...filtered];

  switch (sortBy) {
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'name-desc':
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'country-asc':
      sorted.sort(
        (a, b) =>
          a.country.localeCompare(b.country) || a.name.localeCompare(b.name)
      );
      break;
    case 'deadline':
      sorted.sort(
        (a, b) =>
          (a.deadlineOrder ?? 99) - (b.deadlineOrder ?? 99) ||
          a.name.localeCompare(b.name)
      );
      break;
    case 'amount':
      sorted.sort(
        (a, b) =>
          (b.amountTier ?? 0) - (a.amountTier ?? 0) ||
          a.name.localeCompare(b.name)
      );
      break;
    case 'recommended':
    default:
      sorted.sort((a, b) => Number(b.popular) - Number(a.popular));
      break;
  }

  return sorted;
}

export function getScholarshipBySlug(slug) {
  return SCHOLARSHIPS_DATA.find((item) => item.slug === slug) || null;
}

export function getRelatedScholarships(currentScholarship, limit = 3) {
  if (!currentScholarship) {
    return SCHOLARSHIPS_DATA.slice(0, limit);
  }

  const others = SCHOLARSHIPS_DATA.filter(
    (item) => item.slug !== currentScholarship.slug
  );

  // Priority: 1. Same country, 2. Same degree level, 3. Same field
  const scored = others.map((item) => {
    let score = 0;
    if (item.countrySlug === currentScholarship.countrySlug) score += 4;
    if (item.degreeLevel === currentScholarship.degreeLevel) score += 2;
    if (item.field === currentScholarship.field) score += 1;
    return { item, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((entry) => entry.item);
}

/**
 * Connects scholarship to existing programs in src/data/programs.js without duplicating records.
 */
export function getRelatedProgramsForScholarship(scholarship, limit = 3) {
  if (!scholarship) return [];

  const scored = PROGRAMS_DATA.map((program) => {
    let score = 0;
    if (program.universitySlug === scholarship.universitySlug) score += 4;
    if (program.field === scholarship.field) score += 3;
    if (program.countrySlug === scholarship.countrySlug) score += 2;
    if (program.degreeLevel === scholarship.degreeLevel) score += 1;
    return { program, score };
  }).filter((entry) => entry.score >= 3);

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((entry) => entry.program);
}

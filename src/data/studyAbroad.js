export const STUDY_ABROAD_STAGES = [
  {
    number: '01',
    title: 'Explore',
    description:
      'Research countries, universities, programs, costs, scholarships, and study options.',
    links: [{ label: 'Explore Destinations', to: '/countries', primary: true }],
    note: null,
    isFinal: false,
  },
  {
    number: '02',
    title: 'Get Guidance',
    description:
      'Submit your profile for an initial consultation and discuss your study goals.',
    links: [{ label: 'Get Free Consultation', to: '/consultation', primary: true }],
    note: null,
    isFinal: false,
  },
  {
    number: '03',
    title: 'Choose',
    description:
      'Shortlist suitable universities and programs based on academic background, interests, budget, and destination.',
    links: [
      { label: 'Explore Universities', to: '/universities', primary: false },
      { label: 'Explore Programs', to: '/programs', primary: false },
    ],
    note: null,
    isFinal: false,
  },
  {
    number: '04',
    title: 'Prepare',
    description:
      'Prepare the required application information and supporting documents according to the selected university/program.',
    links: [],
    note: 'Informational guidance only — prepare materials carefully for your target institutions.',
    isFinal: false,
  },
  {
    number: '05',
    title: 'Apply',
    description:
      "Submit applications according to the university's official application process and deadlines.",
    links: [],
    note: 'Application requirements and procedures vary by university and program. Always verify the official requirements.',
    isFinal: false,
  },
  {
    number: '06',
    title: 'Scholarship',
    description: 'Explore available scholarship and funding opportunities.',
    links: [{ label: 'Explore Scholarships', to: '/scholarships', primary: true }],
    note: null,
    isFinal: false,
  },
  {
    number: '07',
    title: 'Visa & Preparation',
    description:
      'After admission, students may need to complete the relevant visa process and prepare for travel.',
    links: [{ label: 'Get Guidance', to: '/consultation', primary: true }],
    note: null,
    isFinal: false,
  },
  {
    number: '08',
    title: 'Start Your Journey',
    description: 'Complete final preparations and begin your studies abroad.',
    links: [{ label: 'Book Final Pre-Departure Consultation', to: '/consultation', primary: true }],
    note: null,
    isFinal: true,
  },
];

export const JOURNEY_ACCORDION_ITEMS = [
  {
    id: 'choosing-country',
    title: 'Choosing a Country',
    content:
      'Compare academic structures, language of instruction, typical degree durations, living environments, and post-study options across destinations before narrowing your focus.',
  },
  {
    id: 'finding-university',
    title: 'Finding the Right University',
    content:
      'Look beyond headline reputation to examine faculty strengths, campus size, city cost of living, research facilities, and available international student support.',
  },
  {
    id: 'selecting-program',
    title: 'Selecting a Program',
    content:
      'Review module focus, degree level, study mode, duration, and prerequisite coursework to ensure each shortlisted degree aligns with your academic background and long-term plans.',
  },
  {
    id: 'checking-requirements',
    title: 'Checking Admission Requirements',
    content:
      'Verify academic grade equivalents, English or local language proficiency scores, and any specialized assessments directly on each university’s official admissions page.',
  },
  {
    id: 'finding-scholarships',
    title: 'Finding Scholarships',
    content:
      'Explore institutional bursaries, merit awards, and external funding options early, as scholarship application windows often close well before general admission deadlines.',
  },
  {
    id: 'preparing-application',
    title: 'Preparing an Application',
    content:
      'Organize transcripts, personal statements, references, and portfolios ahead of time so you can tailor each submission cleanly to the target institution’s requirements.',
  },
  {
    id: 'understanding-visa',
    title: 'Understanding the Visa Process',
    content:
      'Once you hold an official admission offer, consult the relevant country’s official immigration authority to confirm current visa documentation, timelines, and financial proof rules.',
  },
  {
    id: 'preparing-departure',
    title: 'Preparing for Departure',
    content:
      'Arrange student accommodation, health insurance, travel logistics, and university orientation schedules well ahead of your first academic term.',
  },
];

export const PREPARE_BEFORE_APPLY_ITEMS = [
  'Academic records',
  'Passport/identity information',
  'English language requirements',
  'Program-specific requirements',
  'Statement of purpose or personal statement',
  'CV/resume where required',
  'Recommendation letters where required',
  'Financial documentation where applicable',
];

export const INTAKE_EXAMPLES = [
  {
    id: 'intake-fall',
    name: 'Fall / Autumn',
    note: 'Commonly the primary academic intake across Europe, the UK, and North America.',
  },
  {
    id: 'intake-spring',
    name: 'Spring',
    note: 'Offered by selected universities and programs as a secondary entry window.',
  },
  {
    id: 'intake-summer',
    name: 'Summer',
    note: 'Available for specific degrees, language tracks, or specialized short cohorts.',
  },
];

export const APPLICATION_CHECKLIST_ITEMS = [
  { id: 'chk-destination', label: 'Choose destination' },
  { id: 'chk-universities', label: 'Shortlist universities' },
  { id: 'chk-program', label: 'Select program' },
  { id: 'chk-eligibility', label: 'Check eligibility' },
  { id: 'chk-english', label: 'Review English requirements' },
  { id: 'chk-scholarships', label: 'Check scholarship options' },
  { id: 'chk-prepare', label: 'Prepare application information' },
  { id: 'chk-deadline', label: 'Review application deadline' },
  { id: 'chk-submit', label: 'Submit application' },
  { id: 'chk-track', label: 'Track next steps' },
];

export const STUDY_ABROAD_FAQS = [
  {
    id: 'faq-start-planning',
    question: 'When should I start planning to study abroad?',
    answer:
      'Starting 9 to 15 months before your target intake gives you comfortable time to compare destinations, prepare language or standardized tests, explore scholarships, and meet early university deadlines. Always confirm specific timelines with your target institutions.',
  },
  {
    id: 'faq-choose-country',
    question: 'How do I choose the right country?',
    answer:
      'Consider your preferred language of instruction, degree duration, budget framework, subject strengths, and campus lifestyle. Exploring country overviews side by side helps clarify which academic environment fits your priorities best.',
  },
  {
    id: 'faq-choose-university',
    question: 'How do I choose a university?',
    answer:
      'Evaluate faculty alignment, curriculum structure, city environment, student support services, and entry criteria rather than relying on a single ranking number. Shortlisting a balanced mix of institutions is usually most effective.',
  },
  {
    id: 'faq-find-program',
    question: 'How do I find the right program?',
    answer:
      'Filter programs by degree level, subject area, study mode, and duration, then examine core modules and entry prerequisites to verify how well the degree supports your academic and career direction.',
  },
  {
    id: 'faq-scholarships',
    question: 'Can I apply for scholarships?',
    answer:
      'Many universities and external bodies offer merit-based, need-based, or country-specific funding opportunities. Availability, eligibility, and deadlines vary widely, so always verify current details directly on official scholarship pages.',
  },
  {
    id: 'faq-same-requirements',
    question: 'Do all universities have the same requirements?',
    answer:
      'No. Academic thresholds, language score minimums, required documents, and portfolio or test rules differ by country, university, and individual degree program. Always check official institutional guidelines before applying.',
  },
  {
    id: 'faq-deadlines',
    question: 'When should I check application deadlines?',
    answer:
      'Check official deadlines as early as possible—ideally before finalizing your shortlist. Rolling admissions, priority scholarship cut-offs, and restricted-entry programs often close earlier than general application dates.',
  },
  {
    id: 'faq-after-admission',
    question: 'What happens after receiving admission?',
    answer:
      'After receiving an offer, students generally review any remaining conditions, confirm acceptance by the stated date, arrange funding or deposits if required, and begin official visa and accommodation preparations.',
  },
  {
    id: 'faq-need-visa',
    question: 'Do I need a visa?',
    answer:
      'International students commonly require a student visa or residence permit depending on their citizenship and destination country. Because immigration rules change, always consult the destination country’s official immigration authority for current requirements.',
  },
  {
    id: 'faq-get-guidance',
    question: 'Can I get guidance before applying?',
    answer:
      'Yes. You can book a free initial consultation to discuss your academic background, target destinations, and study goals so you have a clearer plan before submitting university applications.',
  },
];

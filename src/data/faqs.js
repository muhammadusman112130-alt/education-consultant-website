export const FAQ_CATEGORIES = [
  'All',
  'General',
  'Study Destinations',
  'Universities',
  'Programs',
  'Scholarships',
  'Admissions',
  'Visa Guidance',
  'Consultation',
];

export const FAQS_DATA = [
  // General
  {
    id: 'faq-gen-1',
    question: 'What does your education consultancy help with?',
    answer:
      'We help students explore international study destinations, compare universities and degree programs, understand scholarship categories, and organize their application steps based on their academic goals.',
    category: 'General',
    popular: true,
    link: { label: 'Learn About Our Approach', to: '/about' },
  },
  {
    id: 'faq-gen-2',
    question: 'How does the study abroad process work?',
    answer:
      'A typical journey moves through exploring destinations, discussing your goals during a consultation, shortlisting universities and programs, preparing required information, applying before official cut-offs, reviewing funding options, and completing pre-departure steps.',
    category: 'General',
    popular: true,
    link: { label: 'View Complete Process', to: '/study-abroad' },
  },
  {
    id: 'faq-gen-3',
    question: 'When should I start planning to study abroad?',
    answer:
      'Starting 9 to 15 months before your intended intake gives you adequate time to compare destinations, prepare language tests, research scholarships, and meet early university application windows. Requirements and cut-offs vary by institution.',
    category: 'General',
    popular: true,
    link: null,
  },
  {
    id: 'faq-gen-4',
    question: "Can I study abroad after completing my bachelor's degree?",
    answer:
      'Yes. Graduates with an accredited undergraduate qualification commonly apply for Master’s, postgraduate diploma, or doctoral programs abroad depending on subject alignment and individual university entry rules.',
    category: 'General',
    popular: false,
    link: { label: 'Explore Master’s Programs', to: '/programs' },
  },

  // Study Destinations
  {
    id: 'faq-dest-1',
    question: 'How do I choose the right country for my studies?',
    answer:
      'Compare language of instruction, degree duration, academic culture, typical living environments, and subject strengths across destinations. Reviewing country overviews side by side helps narrow down two or three realistic fits.',
    category: 'Study Destinations',
    popular: false,
    link: { label: 'Explore Study Destinations', to: '/countries' },
  },
  {
    id: 'faq-dest-2',
    question: 'Which countries can I explore through the website?',
    answer:
      'You can currently explore overview guides for the United Kingdom, Canada, Australia, Germany, the United States, Italy, France, and the Netherlands, with structured filters by region and study level.',
    category: 'Study Destinations',
    popular: false,
    link: { label: 'Browse All Destinations', to: '/countries' },
  },
  {
    id: 'faq-dest-3',
    question: 'Can I compare different study destinations?',
    answer:
      'Yes. Each destination guide organizes overview highlights, typical intake windows, popular fields, and general admission structures so you can compare countries consistently before consulting an advisor.',
    category: 'Study Destinations',
    popular: false,
    link: null,
  },

  // Universities
  {
    id: 'faq-uni-1',
    question: 'How do I choose a university?',
    answer:
      'Look beyond general reputation to assess departmental strengths in your field, campus facilities, city living environment, study modes, and published entry requirements.',
    category: 'Universities',
    popular: false,
    link: { label: 'Browse Universities', to: '/universities' },
  },
  {
    id: 'faq-uni-2',
    question: 'Can I search universities by country?',
    answer:
      'Yes. On the Universities page you can search by university name, city, country, or subject area, and combine filters for Country, Study Level, Field, and City.',
    category: 'Universities',
    popular: false,
    link: { label: 'Search Universities', to: '/universities' },
  },
  {
    id: 'faq-uni-3',
    question: "How can I check a university's official requirements?",
    answer:
      'Requirements can vary by country, university, program, and applicant. Always verify the latest academic, language, and deadline details directly on the university’s official website before applying.',
    category: 'Universities',
    popular: false,
    link: null,
  },

  // Programs
  {
    id: 'faq-prog-1',
    question: 'How do I choose the right program?',
    answer:
      'Review degree level, core subject modules, typical duration, and study mode rather than relying only on the degree title. Checking prerequisite subjects helps confirm whether your academic background fits.',
    category: 'Programs',
    popular: false,
    link: { label: 'Explore Programs', to: '/programs' },
  },
  {
    id: 'faq-prog-2',
    question: 'Can I search programs by field of study?',
    answer:
      'Yes. The Programs directory supports searching and filtering across fields such as Computer Science, Artificial Intelligence, Data Science, Engineering, Business, Medicine, Law, Arts & Design, and Education.',
    category: 'Programs',
    popular: false,
    link: { label: 'Filter Programs by Field', to: '/programs' },
  },
  {
    id: 'faq-prog-3',
    question: "What is the difference between bachelor's, master's, and PhD programs?",
    answer:
      'Bachelor’s degrees provide foundational undergraduate education (typically 3–4 years), Master’s programs offer focused postgraduate specialization (often 1–2 years), and PhD tracks center on original doctoral research under faculty supervision.',
    category: 'Programs',
    popular: false,
    link: null,
  },

  // Scholarships
  {
    id: 'faq-sch-1',
    question: 'Can you help me find scholarships?',
    answer:
      'We help students explore common scholarship categories—such as merit-based awards, tuition support, need-based grants, and research fellowships—and understand where to check official eligibility and application rules.',
    category: 'Scholarships',
    popular: true,
    link: { label: 'Explore Scholarships', to: '/scholarships' },
  },
  {
    id: 'faq-sch-2',
    question: 'Are scholarships guaranteed?',
    answer:
      'No. Scholarships are competitive and depend on each awarding body’s criteria, available funding, and applicant pool. Neither admission nor scholarship awards can ever be guaranteed.',
    category: 'Scholarships',
    popular: true,
    link: null,
  },
  {
    id: 'faq-sch-3',
    question: 'How can I check scholarship eligibility?',
    answer:
      'Requirements can vary by country, university, program, and applicant. Review general criteria on our Scholarships page as a starting point, then verify exact academic, citizenship, and income requirements on the official scholarship website.',
    category: 'Scholarships',
    popular: false,
    link: { label: 'Browse Sample Scholarships', to: '/scholarships' },
  },
  {
    id: 'faq-sch-4',
    question: 'Where should I verify scholarship deadlines?',
    answer:
      'Always verify current funding deadlines, opening dates, and submission instructions directly on the official university, government, or foundation scholarship portal.',
    category: 'Scholarships',
    popular: false,
    link: null,
  },

  // Admissions
  {
    id: 'faq-adm-1',
    question: 'What documents may be required for an application?',
    answer:
      'Depending on the university and program, applicants are commonly asked for academic transcripts, passport/identity details, English language scores, a personal statement or statement of purpose, CV/resume, reference letters, or a creative portfolio.',
    category: 'Admissions',
    popular: false,
    link: { label: 'View Preparation Checklist', to: '/study-abroad' },
  },
  {
    id: 'faq-adm-2',
    question: 'Do admission requirements differ between universities?',
    answer:
      'Yes. Requirements can vary by country, university, program, and applicant. Always verify the latest information through the relevant official source before submitting an application.',
    category: 'Admissions',
    popular: false,
    link: null,
  },
  {
    id: 'faq-adm-3',
    question: 'When should I check application deadlines?',
    answer:
      'Check official deadlines as early as possible in your planning process. Priority rounds, capped courses, and scholarship-linked admissions often close significantly earlier than general deadlines.',
    category: 'Admissions',
    popular: false,
    link: null,
  },
  {
    id: 'faq-adm-4',
    question: 'Can I apply to more than one university?',
    answer:
      'In most countries, students apply to a balanced shortlist of multiple institutions or programs—subject to any national portal rules or application limits—so they have realistic options to compare.',
    category: 'Admissions',
    popular: false,
    link: null,
  },

  // Visa Guidance
  {
    id: 'faq-visa-1',
    question: 'Do I need a student visa?',
    answer:
      'Whether you need a student visa or residence permit depends on your citizenship, destination country, and duration of study. Always confirm requirements through the destination country’s official immigration authority.',
    category: 'Visa Guidance',
    popular: false,
    link: null,
  },
  {
    id: 'faq-visa-2',
    question: 'Can you help me understand the visa process?',
    answer:
      'We provide general guidance to help you understand typical post-admission steps and organize common supporting information, while encouraging you to follow official government immigration instructions.',
    category: 'Visa Guidance',
    popular: false,
    link: { label: 'Read Study Abroad Steps', to: '/study-abroad' },
  },
  {
    id: 'faq-visa-3',
    question: 'Does visa approval depend on the consultancy?',
    answer:
      'No. Visa decisions are made solely by the official immigration authorities of the destination country. No education consultancy can control or guarantee visa approval or processing times.',
    category: 'Visa Guidance',
    popular: false,
    link: null,
  },
  {
    id: 'faq-visa-4',
    question: 'Where should I verify current visa requirements?',
    answer:
      'Requirements can vary by country, university, program, and applicant, and immigration policies change over time. Always verify the latest rules, fees, and documentation directly on the relevant government immigration website.',
    category: 'Visa Guidance',
    popular: false,
    link: null,
  },

  // Consultation
  {
    id: 'faq-cons-1',
    question: 'What is included in the free consultation?',
    answer:
      'A free initial consultation is an exploratory conversation to understand your academic background, preferred countries, fields of study, and timeline so we can help clarify suitable next steps.',
    category: 'Consultation',
    popular: true,
    link: { label: 'Request Free Consultation', to: '/consultation' },
  },
  {
    id: 'faq-cons-2',
    question: 'How do I request a consultation?',
    answer:
      'You can request a session directly through the Free Consultation page or reach out via our Contact page with your study goals and questions.',
    category: 'Consultation',
    popular: false,
    link: { label: 'Go to Free Consultation', to: '/consultation' },
  },
  {
    id: 'faq-cons-3',
    question: 'What information should I provide in the consultation form?',
    answer:
      'Sharing your current education level, preferred destination countries, fields of interest, target degree level, and approximate intake timeline helps consultants prepare more relevant guidance.',
    category: 'Consultation',
    popular: false,
    link: null,
  },
  {
    id: 'faq-cons-4',
    question: 'Will I need an account to request a consultation?',
    answer:
      'No account or login is required to browse destinations, universities, programs, scholarships, or to request an initial consultation.',
    category: 'Consultation',
    popular: false,
    link: null,
  },
];

export function getPopularFAQs(faqs = FAQS_DATA) {
  return faqs.filter((item) => item.popular);
}

export function filterFAQs(faqs, { search = '', category = 'All' }) {
  const query = search.trim().toLowerCase();

  return faqs.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesSearch =
      !query ||
      item.question.toLowerCase().includes(query) ||
      item.answer.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });
}

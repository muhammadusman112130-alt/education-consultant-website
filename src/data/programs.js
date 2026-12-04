import { matchesIntakePeriod } from '../utils/filterUtils';

export const PROGRAMS_DATA = [
  {
    id: 'prog-msc-cs-uk',
    name: 'MSc Computer Science',
    slug: 'msc-computer-science',
    university: 'University of Birmingham (Demo)',
    universitySlug: 'university-of-birmingham',
    country: 'United Kingdom',
    countrySlug: 'united-kingdom',
    city: 'Birmingham',
    degreeLevel: "Master's",
    field: 'Computer Science',
    studyMode: 'Full-time',
    duration: '1 Year',
    popular: true,
    overview:
      'An intensive postgraduate computing degree designed for graduates seeking deeper mastery in distributed systems, software architecture, and applied machine intelligence. Listed details serve as an illustrative demo entry structured for future institution verification.',
    highlights: [
      'Advanced Computing Systems',
      'Algorithms & Complexity',
      'Software Engineering Methods',
      'Data Structures & Cloud Architecture',
      'Applied Research Dissertation',
    ],
    entryRequirements: {
      academic:
        'Accredited Bachelor’s degree in computing or a closely related quantitative discipline (sample criteria).',
      englishLanguage:
        'Academic English proficiency (such as IELTS or TOEFL) meeting postgraduate faculty benchmarks.',
      documents:
        'Academic transcripts, personal statement, updated CV, and academic references.',
      additional:
        'Programming portfolio or foundational mathematics coursework may be reviewed.',
    },
    englishRequirements: 'IELTS Academic / TOEFL iBT (institution-specific score required)',
    intakePeriods: ['September', 'January'],
    tuitionInfo: {
      exampleRange: '£24,000 – £32,000 total program fee (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-cs-uk-1',
        name: 'UK Computing Merit Bursary (Demo)',
        description:
          'Sample tuition reduction modeling postgraduate merit awards for computing applicants.',
        eligibility: 'Holders of strong undergraduate honors and an academic offer (demo).',
      },
      {
        id: 'sch-cs-uk-2',
        name: 'Global STEM Postgraduate Award (Demo)',
        description:
          'Illustrative partial funding aimed at international students entering technology Master’s programs.',
        eligibility: 'International applicants to eligible STEM courses (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-bsc-cs-uk',
    name: 'BSc Software Engineering',
    slug: 'bsc-software-engineering',
    university: 'University of Birmingham (Demo)',
    universitySlug: 'university-of-birmingham',
    country: 'United Kingdom',
    countrySlug: 'united-kingdom',
    city: 'Birmingham',
    degreeLevel: "Bachelor's",
    field: 'Computer Science',
    studyMode: 'Full-time',
    duration: '3 Years',
    popular: true,
    overview:
      'A three-year undergraduate pathway focusing on modern software design, web-scale engineering, testing practices, and team-based product delivery.',
    highlights: [
      'Object-Oriented & Functional Design',
      'Database Systems & APIs',
      'Software Testing & DevOps',
      'Human-Computer Interaction',
      'Team Engineering Capstone',
    ],
    entryRequirements: {
      academic: 'Recognized secondary qualification (A-Levels, IB, or equivalent) with strong mathematics.',
      englishLanguage: 'Accepted English language proficiency certification.',
      documents: 'Academic transcripts, personal statement, and school reference.',
      additional: 'Prior coding experience is helpful though typically not mandatory.',
    },
    englishRequirements: 'IELTS Academic / TOEFL iBT (faculty standards apply)',
    intakePeriods: ['September'],
    tuitionInfo: {
      exampleRange: '£22,000 – £28,000 / year (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-swe-uk-1',
        name: 'Undergraduate STEM Entrance Grant (Demo)',
        description: 'Sample first-year fee offset for international engineering and computing entrants.',
        eligibility: 'High secondary academic achievement (demo criteria).',
      },
      {
        id: 'sch-swe-uk-2',
        name: 'Global Future Technologists Bursary (Demo)',
        description: 'Illustrative merit award supporting undergraduate computing students.',
        eligibility: 'Conditional or unconditional offer holders (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-msc-ai-london',
    name: 'MSc Applied Artificial Intelligence',
    slug: 'msc-applied-artificial-intelligence',
    university: 'Bloomsbury School of Economics (Demo)',
    universitySlug: 'bloomsbury-school-of-economics',
    country: 'United Kingdom',
    countrySlug: 'united-kingdom',
    city: 'London',
    degreeLevel: "Master's",
    field: 'Artificial Intelligence',
    studyMode: 'Full-time',
    duration: '1 Year',
    popular: true,
    overview:
      'Focused on bridging statistical machine learning with organizational strategy, governance, and ethical deployment in finance and public policy.',
    highlights: [
      'Machine Learning & Neural Networks',
      'Natural Language Processing',
      'AI Governance & Ethics',
      'Quantitative Decision Systems',
      'Applied Industry Project',
    ],
    entryRequirements: {
      academic: 'Undergraduate degree in computer science, economics, mathematics, or quantitative field.',
      englishLanguage: 'Higher postgraduate English proficiency standard.',
      documents: 'Transcripts, statement of purpose, two references, and CV.',
      additional: 'Linear algebra and Python programming readiness recommended.',
    },
    englishRequirements: 'IELTS Academic / TOEFL iBT meeting postgraduate requirements',
    intakePeriods: ['September'],
    tuitionInfo: {
      exampleRange: '£28,000 – £36,000 total program fee (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-ai-uk-1',
        name: 'London AI Innovation Scholarship (Demo)',
        description: 'Sample tuition support for postgraduate applicants in artificial intelligence.',
        eligibility: 'Demonstrated quantitative strength and offer status (demo).',
      },
      {
        id: 'sch-ai-uk-2',
        name: 'Bloomsbury Graduate Merit Award (Demo)',
        description: 'Example merit bursary for international taught Master’s entrants.',
        eligibility: 'Strong academic record and personal statement (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-bsc-finance-london',
    name: 'BSc Finance & Investment Management',
    slug: 'bsc-finance-investment-management',
    university: 'Bloomsbury School of Economics (Demo)',
    universitySlug: 'bloomsbury-school-of-economics',
    country: 'United Kingdom',
    countrySlug: 'united-kingdom',
    city: 'London',
    degreeLevel: "Bachelor's",
    field: 'Business',
    studyMode: 'Full-time',
    duration: '3 Years',
    popular: false,
    overview:
      'Equips undergraduates with rigorous foundations in corporate finance, asset pricing, financial econometrics, and international capital markets.',
    highlights: [
      'Corporate Valuation & Accounting',
      'Financial Econometrics',
      'Portfolio Theory & Risk',
      'Global Macroeconomics',
    ],
    entryRequirements: {
      academic: 'Strong secondary mathematics and economics/business background.',
      englishLanguage: 'Recognized English proficiency test.',
      documents: 'Transcripts, personal statement, and academic reference.',
      additional: 'Quantitative aptitude review where specified.',
    },
    englishRequirements: 'IELTS Academic / TOEFL iBT',
    intakePeriods: ['September'],
    tuitionInfo: {
      exampleRange: '£23,000 – £29,000 / year (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-fin-uk-1',
        name: 'Undergraduate Economics Bursary (Demo)',
        description: 'Sample partial tuition support for incoming finance undergraduates.',
        eligibility: 'Strong quantitative secondary grades (demo).',
      },
      {
        id: 'sch-fin-uk-2',
        name: 'International Scholars Award (Demo)',
        description: 'Illustrative merit funding across business and finance tracks.',
        eligibility: 'Admitted international students (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-hbsc-cs-toronto',
    name: 'HBSc Computer Science (Co-op)',
    slug: 'hbsc-computer-science-coop',
    university: 'Northbridge University of Toronto (Demo)',
    universitySlug: 'northbridge-university-of-toronto',
    country: 'Canada',
    countrySlug: 'canada',
    city: 'Toronto',
    degreeLevel: "Bachelor's",
    field: 'Computer Science',
    studyMode: 'Full-time',
    duration: '4 Years+',
    popular: true,
    overview:
      'A four-year honors degree combining foundational computing science with optional co-op work placements across Canada’s technology sector.',
    highlights: [
      'Operating Systems & Compilers',
      'Software Design & Architecture',
      'Database Management',
      'Co-op Industry Work Terms',
      'Cyber Security Principles',
    ],
    entryRequirements: {
      academic: 'Strong secondary diploma including calculus and senior mathematics.',
      englishLanguage: 'IELTS Academic or TOEFL iBT meeting Canadian admission standards.',
      documents: 'Official secondary transcripts and supplementary student profile.',
      additional: 'Co-op placement eligibility evaluated during program progression.',
    },
    englishRequirements: 'IELTS Academic / TOEFL iBT',
    intakePeriods: ['September', 'January'],
    tuitionInfo: {
      exampleRange: 'CAD $38,000 – $54,000 / year (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-cs-ca-1',
        name: 'Ontario Computing Entrance Award (Demo)',
        description: 'Sample automatic merit scholarship for incoming honors computing students.',
        eligibility: 'Top secondary school academic average (demo).',
      },
      {
        id: 'sch-cs-ca-2',
        name: 'Northbridge Global Scholars Grant (Demo)',
        description: 'Illustrative multi-year tuition support for international undergraduates.',
        eligibility: 'Academic merit and leadership profile (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-msc-ai-toronto',
    name: 'MSc Artificial Intelligence & Machine Learning',
    slug: 'msc-artificial-intelligence-machine-learning',
    university: 'Northbridge University of Toronto (Demo)',
    universitySlug: 'northbridge-university-of-toronto',
    country: 'Canada',
    countrySlug: 'canada',
    city: 'Toronto',
    degreeLevel: "Master's",
    field: 'Artificial Intelligence',
    studyMode: 'Full-time',
    duration: '2 Years',
    popular: true,
    overview:
      'Research-oriented graduate study covering deep learning architectures, reinforcement learning, computer vision, and applied AI ethics.',
    highlights: [
      'Deep Learning & Representation',
      'Probabilistic Graphical Models',
      'Computer Vision & Robotics',
      'Applied Research Thesis',
    ],
    entryRequirements: {
      academic: 'Four-year Bachelor’s degree in computer science, engineering, or mathematics.',
      englishLanguage: 'IELTS or TOEFL satisfying graduate school standards.',
      documents: 'Transcripts, statement of research interest, three references, and CV.',
      additional: 'Research publications or lab project experience strengthens applications.',
    },
    englishRequirements: 'IELTS Academic / TOEFL iBT',
    intakePeriods: ['September'],
    tuitionInfo: {
      exampleRange: 'CAD $28,000 – $44,000 / year (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-ai-ca-1',
        name: 'Canadian AI Graduate Fellowship (Demo)',
        description: 'Sample research stipend and tuition support for Master’s AI scholars.',
        eligibility: 'Admitted thesis-track candidates (demo).',
      },
      {
        id: 'sch-ai-ca-2',
        name: 'Faculty Research Assistantship (Demo)',
        description: 'Illustrative funding linked to faculty research laboratories.',
        eligibility: 'Graduate students matched with faculty supervisors (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-mds-vancouver',
    name: 'Master of Data Science',
    slug: 'master-of-data-science',
    university: 'Pacific Coast Research University (Demo)',
    universitySlug: 'pacific-coast-research-university',
    country: 'Canada',
    countrySlug: 'canada',
    city: 'Vancouver',
    degreeLevel: "Master's",
    field: 'Data Science',
    studyMode: 'Full-time',
    duration: '1 Year',
    popular: true,
    overview:
      'An accelerated one-year professional degree emphasizing statistical computing, data engineering pipelines, visualization, and real-world industry capstones.',
    highlights: [
      'Statistical Inference & Modeling',
      'Distributed Data Engineering',
      'Interactive Data Visualization',
      'Industry Capstone Project',
    ],
    entryRequirements: {
      academic: 'Accredited Bachelor’s degree with introductory programming, calculus, and statistics.',
      englishLanguage: 'IELTS or TOEFL meeting graduate requirements.',
      documents: 'Transcripts, statement of intent, CV, and references.',
      additional: 'Prerequisite coursework check during admissions review.',
    },
    englishRequirements: 'IELTS Academic / TOEFL iBT',
    intakePeriods: ['September'],
    tuitionInfo: {
      exampleRange: 'CAD $36,000 – $48,000 total program fee (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-ds-ca-1',
        name: 'Pacific Data Science Merit Grant (Demo)',
        description: 'Sample partial tuition award for incoming data science cohort.',
        eligibility: 'Strong quantitative undergraduate record (demo).',
      },
      {
        id: 'sch-ds-ca-2',
        name: 'West Coast Analytics Bursary (Demo)',
        description: 'Example entrance bursary supporting international Master’s students.',
        eligibility: 'Offer holders demonstrating academic distinction (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-bcom-vancouver',
    name: 'BCom International Business Administration',
    slug: 'bcom-international-business-administration',
    university: 'Pacific Coast Research University (Demo)',
    universitySlug: 'pacific-coast-research-university',
    country: 'Canada',
    countrySlug: 'canada',
    city: 'Vancouver',
    degreeLevel: "Bachelor's",
    field: 'Business',
    studyMode: 'Full-time',
    duration: '4 Years+',
    popular: false,
    overview:
      'Prepares students for cross-border management through coursework in strategy, global supply chains, organizational leadership, and financial accounting.',
    highlights: [
      'Global Strategy & Trade',
      'Financial & Managerial Accounting',
      'Supply Chain Analytics',
      'Organizational Leadership',
    ],
    entryRequirements: {
      academic: 'Strong high school graduation average including senior mathematics.',
      englishLanguage: 'IELTS Academic / TOEFL iBT.',
      documents: 'Official transcripts and personal profile responses.',
      additional: 'Co-op and international exchange options available.',
    },
    englishRequirements: 'IELTS Academic / TOEFL iBT',
    intakePeriods: ['September', 'January'],
    tuitionInfo: {
      exampleRange: 'CAD $34,000 – $46,000 / year (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-biz-ca-1',
        name: 'Commerce Entrance Scholarship (Demo)',
        description: 'Sample merit award for incoming Bachelor of Commerce students.',
        eligibility: 'High school academic and extracurricular standing (demo).',
      },
      {
        id: 'sch-biz-ca-2',
        name: 'International Leadership Grant (Demo)',
        description: 'Illustrative bursary supporting international undergraduates.',
        eligibility: 'Admitted students meeting leadership criteria (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-bmed-sydney',
    name: 'Bachelor of Medical Science',
    slug: 'bachelor-of-medical-science',
    university: 'Pacific Sandstone University (Demo)',
    universitySlug: 'pacific-sandstone-university',
    country: 'Australia',
    countrySlug: 'australia',
    city: 'Sydney',
    degreeLevel: "Bachelor's",
    field: 'Medicine',
    studyMode: 'Full-time',
    duration: '3 Years',
    popular: true,
    overview:
      'Foundational biomedical and clinical sciences degree preparing students for medical research, healthcare innovation, or graduate-entry medical pathways.',
    highlights: [
      'Human Anatomy & Physiology',
      'Cellular & Molecular Biology',
      'Pharmacology & Pathology',
      'Biomedical Laboratory Research',
    ],
    entryRequirements: {
      academic: 'Equivalent Year 12 qualification with chemistry, biology, and mathematics.',
      englishLanguage: 'Higher IELTS or PTE Academic requirement for health disciplines.',
      documents: 'Academic transcripts, passport copy, and supplementary statements.',
      additional: 'Separate admissions tests apply for direct clinical medicine degrees.',
    },
    englishRequirements: 'IELTS Academic / PTE Academic',
    intakePeriods: ['February', 'July'],
    tuitionInfo: {
      exampleRange: 'AUD $42,000 – $52,000 / year (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-med-au-1',
        name: 'Sydney Health Sciences Bursary (Demo)',
        description: 'Sample first-year tuition support for biomedical science entrants.',
        eligibility: 'Strong science academic grades (demo).',
      },
      {
        id: 'sch-med-au-2',
        name: 'Pacific International Scholar Award (Demo)',
        description: 'Illustrative merit scholarship for international undergraduates.',
        eligibility: 'Top academic admission rank (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-march-sydney',
    name: 'Master of Architecture & Urban Design',
    slug: 'master-of-architecture-urban-design',
    university: 'Pacific Sandstone University (Demo)',
    universitySlug: 'pacific-sandstone-university',
    country: 'Australia',
    countrySlug: 'australia',
    city: 'Sydney',
    degreeLevel: "Master's",
    field: 'Arts & Design',
    studyMode: 'Full-time',
    duration: '2 Years',
    popular: false,
    overview:
      'Studio-driven postgraduate program examining climate-responsive architecture, timber fabrication, and resilient coastal urbanism.',
    highlights: [
      'Architectural Design Studios',
      'Sustainable Timber & Materiality',
      'Urban Ecology & Planning',
      'Computational Fabrication',
    ],
    entryRequirements: {
      academic: 'Recognized Bachelor’s degree in architecture or spatial design.',
      englishLanguage: 'IELTS or PTE Academic meeting university standards.',
      documents: 'Academic transcripts, curated design portfolio, and statement of intent.',
      additional: 'Portfolio review is central to admissions selection.',
    },
    englishRequirements: 'IELTS Academic / PTE Academic',
    intakePeriods: ['February', 'July'],
    tuitionInfo: {
      exampleRange: 'AUD $38,000 – $48,000 / year (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-arch-au-1',
        name: 'Design Studio Excellence Grant (Demo)',
        description: 'Sample portfolio-based scholarship for Master of Architecture entrants.',
        eligibility: 'Merit portfolio assessment (demo).',
      },
      {
        id: 'sch-arch-au-2',
        name: 'Sustainable Cities Fellowship (Demo)',
        description: 'Example research-linked award for urban design candidates.',
        eligibility: 'Admitted students in urban design studios (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-beng-melbourne',
    name: 'BEng Civil & Infrastructure Engineering',
    slug: 'beng-civil-infrastructure-engineering',
    university: 'Yarra Valley University (Demo)',
    universitySlug: 'yarra-valley-university',
    country: 'Australia',
    countrySlug: 'australia',
    city: 'Melbourne',
    degreeLevel: "Bachelor's",
    field: 'Engineering',
    studyMode: 'Full-time',
    duration: '4 Years+',
    popular: false,
    overview:
      'Prepares future civil engineers with structural analysis, geotechnical modeling, water systems design, and industry-integrated project management.',
    highlights: [
      'Structural Mechanics & Steel/Concrete Design',
      'Geotechnical Engineering',
      'Water & Environmental Systems',
      'Engineering Project Capstone',
    ],
    entryRequirements: {
      academic: 'Year 12 equivalent with advanced mathematics and physics/chemistry.',
      englishLanguage: 'IELTS Academic or PTE Academic.',
      documents: 'Certified transcripts and completion certificates.',
      additional: 'Practical engineering placement hours integrated in senior years.',
    },
    englishRequirements: 'IELTS Academic / PTE Academic',
    intakePeriods: ['February', 'July'],
    tuitionInfo: {
      exampleRange: 'AUD $36,000 – $46,000 / year (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-eng-au-1',
        name: 'Melbourne Engineering Entrance Award (Demo)',
        description: 'Sample tuition discount for incoming international engineering students.',
        eligibility: 'Strong STEM secondary scores (demo).',
      },
      {
        id: 'sch-eng-au-2',
        name: 'Infrastructure Leaders Bursary (Demo)',
        description: 'Illustrative partial scholarship supporting engineering undergraduates.',
        eligibility: 'Offer holders meeting merit criteria (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-mba-analytics-melbourne',
    name: 'Master of Business Analytics',
    slug: 'master-of-business-analytics',
    university: 'Yarra Valley University (Demo)',
    universitySlug: 'yarra-valley-university',
    country: 'Australia',
    countrySlug: 'australia',
    city: 'Melbourne',
    degreeLevel: "Master's",
    field: 'Data Science',
    studyMode: 'Part-time',
    duration: '2 Years',
    popular: false,
    overview:
      'Flexible postgraduate analytics program combining predictive modeling, cloud data tools, and executive decision communication.',
    highlights: [
      'Predictive & Prescriptive Modeling',
      'Enterprise Data Warehousing',
      'Visual Storytelling for Strategy',
      'Applied Industry Consulting',
    ],
    entryRequirements: {
      academic: 'Accredited Bachelor’s degree; quantitative coursework or analytics experience.',
      englishLanguage: 'IELTS Academic or PTE Academic.',
      documents: 'Transcripts, CV, and statement of purpose.',
      additional: 'Note: Part-time study eligibility for international visas varies by country.',
    },
    englishRequirements: 'IELTS Academic / PTE Academic',
    intakePeriods: ['February', 'July'],
    tuitionInfo: {
      exampleRange: 'AUD $34,000 – $44,000 / year equivalent (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-ba-au-1',
        name: 'Analytics Merit Bursary (Demo)',
        description: 'Sample tuition offset for incoming business analytics students.',
        eligibility: 'Strong undergraduate GPA (demo).',
      },
      {
        id: 'sch-ba-au-2',
        name: 'Yarra Postgraduate Grant (Demo)',
        description: 'Illustrative support for coursework Master’s applicants.',
        eligibility: 'Admitted students meeting merit review (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-msc-robotics-munich',
    name: 'MSc Robotics & Autonomous Engineering',
    slug: 'msc-robotics-autonomous-engineering',
    university: 'Bavaria Institute of Technology (Demo)',
    universitySlug: 'bavaria-institute-of-technology',
    country: 'Germany',
    countrySlug: 'germany',
    city: 'Munich',
    degreeLevel: "Master's",
    field: 'Engineering',
    studyMode: 'Full-time',
    duration: '2 Years',
    popular: true,
    overview:
      'English-taught technical Master’s blending control theory, robotic perception, embedded systems, and hands-on lab experimentation.',
    highlights: [
      'Robotic Kinematics & Control',
      'Sensor Fusion & Perception',
      'Embedded Real-Time Systems',
      'Research Lab Thesis',
    ],
    entryRequirements: {
      academic: 'Bachelor’s degree in mechanical, electrical, or computer engineering with matching credits.',
      englishLanguage: 'IELTS or TOEFL for English-taught track.',
      documents: 'Transcripts, module syllabi, CV, motivation letter, and APS/VPD where required.',
      additional: 'Technical aptitude interview may be conducted.',
    },
    englishRequirements: 'IELTS Academic / TOEFL iBT',
    intakePeriods: ['October', 'April'],
    tuitionInfo: {
      exampleRange: '€0 – €3,000 / year public fee model (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-rob-de-1',
        name: 'Bavaria Robotics Fellowship (Demo)',
        description: 'Sample monthly living stipend for engineering Master’s students.',
        eligibility: 'Top undergraduate engineering GPA (demo).',
      },
      {
        id: 'sch-rob-de-2',
        name: 'European STEM Mobility Award (Demo)',
        description: 'Illustrative support for international technical students.',
        eligibility: 'Admitted STEM graduate students (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-phd-ai-munich',
    name: 'PhD Machine Intelligence & Systems',
    slug: 'phd-machine-intelligence-systems',
    university: 'Bavaria Institute of Technology (Demo)',
    universitySlug: 'bavaria-institute-of-technology',
    country: 'Germany',
    countrySlug: 'germany',
    city: 'Munich',
    degreeLevel: 'PhD',
    field: 'Artificial Intelligence',
    studyMode: 'Full-time',
    duration: '4 Years+',
    popular: false,
    overview:
      'Doctoral research track supervised within specialized German AI and cyber-physical systems laboratories, culminating in peer-reviewed publications and dissertation.',
    highlights: [
      'Independent Doctoral Research',
      'Foundation Models & Safety',
      'International Conference Publishing',
      'Colloquia & Lab Teaching',
    ],
    entryRequirements: {
      academic: 'Accredited Master’s degree in computer science, mathematics, or engineering.',
      englishLanguage: 'Proficient academic English for international research.',
      documents: 'Research proposal, Master’s thesis abstract, transcripts, CV, and supervisor endorsement.',
      additional: 'Prior alignment with a supervising professor is typically required.',
    },
    englishRequirements: 'Academic English proficiency verified by research group',
    intakePeriods: ['October', 'April'],
    tuitionInfo: {
      exampleRange: 'Typically funded or low semester fee (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-phd-de-1',
        name: 'Doctoral Research Contract / Stipend (Demo)',
        description: 'Sample funding structure supporting full-time doctoral researchers.',
        eligibility: 'Supervisor acceptance and research project fit (demo).',
      },
      {
        id: 'sch-phd-de-2',
        name: 'German Academic Research Grant (Demo)',
        description: 'Illustrative doctoral fellowship for international scholars.',
        eligibility: 'Strong Master’s research record (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-msc-cyber-berlin',
    name: 'MSc Cyber Security & Distributed Systems',
    slug: 'msc-cyber-security-distributed-systems',
    university: 'Spree Research University (Demo)',
    universitySlug: 'spree-research-university',
    country: 'Germany',
    countrySlug: 'germany',
    city: 'Berlin',
    degreeLevel: "Master's",
    field: 'Computer Science',
    studyMode: 'Full-time',
    duration: '2 Years',
    popular: true,
    overview:
      'Graduate specialization in applied cryptography, network security, cloud resilience, and privacy-preserving software engineering.',
    highlights: [
      'Applied Cryptography',
      'Network & Cloud Security',
      'Secure Software Architecture',
      'Privacy Engineering & Governance',
    ],
    entryRequirements: {
      academic: 'Bachelor’s in computer science or IT with systems and discrete mathematics.',
      englishLanguage: 'IELTS or TOEFL for English-taught cohorts.',
      documents: 'Transcripts, CV, motivation letter, and credential verification.',
      additional: 'Systems programming background expected.',
    },
    englishRequirements: 'IELTS Academic / TOEFL iBT',
    intakePeriods: ['October', 'April'],
    tuitionInfo: {
      exampleRange: '€0 – €1,500 / year semester contributions (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-sec-de-1',
        name: 'Berlin Security Scholars Grant (Demo)',
        description: 'Sample living stipend for cyber security Master’s entrants.',
        eligibility: 'Strong computing GPA and motivation statement (demo).',
      },
      {
        id: 'sch-sec-de-2',
        name: 'European Digital Trust Bursary (Demo)',
        description: 'Illustrative support for distributed systems research.',
        eligibility: 'Admitted graduate students (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-llm-law-berlin',
    name: 'LLM International & European Law',
    slug: 'llm-international-european-law',
    university: 'Spree Research University (Demo)',
    universitySlug: 'spree-research-university',
    country: 'Germany',
    countrySlug: 'germany',
    city: 'Berlin',
    degreeLevel: "Master's",
    field: 'Law',
    studyMode: 'Full-time',
    duration: '1 Year',
    popular: false,
    overview:
      'One-year postgraduate legal specialization addressing European regulatory frameworks, cross-border arbitration, technology law, and human rights.',
    highlights: [
      'European Union Regulatory Law',
      'International Commercial Arbitration',
      'Digital & Data Governance Law',
      'Master’s Legal Thesis',
    ],
    entryRequirements: {
      academic: 'First professional law degree (LLB or equivalent) with strong standing.',
      englishLanguage: 'High English proficiency (C1/IELTS equivalent).',
      documents: 'Law transcripts, motivation letter, two academic references, and CV.',
      additional: 'Prior legal internship or bar qualification is advantageous.',
    },
    englishRequirements: 'IELTS Academic / TOEFL iBT',
    intakePeriods: ['October'],
    tuitionInfo: {
      exampleRange: '€4,000 – €9,500 specialized LLM fee (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-law-de-1',
        name: 'Berlin European Law Fellowship (Demo)',
        description: 'Sample partial fee waiver for international LLM applicants.',
        eligibility: 'Outstanding LLB record (demo).',
      },
      {
        id: 'sch-law-de-2',
        name: 'Global Governance Bursary (Demo)',
        description: 'Illustrative stipend supporting comparative law scholars.',
        eligibility: 'Admitted LLM candidates (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-bs-cs-boston',
    name: 'BS Computer Science & Engineering',
    slug: 'bs-computer-science-engineering',
    university: 'Cambridge Bay University (Demo)',
    universitySlug: 'cambridge-bay-university',
    country: 'United States',
    countrySlug: 'united-states',
    city: 'Boston',
    degreeLevel: "Bachelor's",
    field: 'Computer Science',
    studyMode: 'Full-time',
    duration: '4 Years+',
    popular: true,
    overview:
      'Four-year US undergraduate degree pairing rigorous algorithms, systems engineering, and AI electives with broad liberal arts flexibility.',
    highlights: [
      'Discrete Math & Algorithms',
      'Systems & Cloud Computing',
      'Undergraduate Lab Research',
      'Interdisciplinary Electives',
    ],
    entryRequirements: {
      academic: 'Holistic review of strong secondary transcript and rigorous STEM coursework.',
      englishLanguage: 'TOEFL iBT or IELTS Academic.',
      documents: 'Application essays, recommendation letters, and official school transcripts.',
      additional: 'Standardized tests optional or required depending on institutional policy.',
    },
    englishRequirements: 'TOEFL iBT / IELTS Academic',
    intakePeriods: ['September', 'January'],
    tuitionInfo: {
      exampleRange: 'USD $52,000 – $64,000 / year (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-cs-us-1',
        name: 'New England Presidential Grant (Demo)',
        description: 'Sample merit tuition award for incoming US undergraduates.',
        eligibility: 'Holistic academic distinction (demo).',
      },
      {
        id: 'sch-cs-us-2',
        name: 'Boston Computing Innovation Award (Demo)',
        description: 'Illustrative STEM scholarship for computer science majors.',
        eligibility: 'Admitted BS candidates (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-mba-boston',
    name: 'Master of Business Administration (MBA)',
    slug: 'master-of-business-administration',
    university: 'Cambridge Bay University (Demo)',
    universitySlug: 'cambridge-bay-university',
    country: 'United States',
    countrySlug: 'united-states',
    city: 'Boston',
    degreeLevel: "Master's",
    field: 'Business',
    studyMode: 'Full-time',
    duration: '2 Years',
    popular: true,
    overview:
      'Two-year general management MBA grounded in case-method decision-making, corporate finance, entrepreneurial ventures, and global leadership.',
    highlights: [
      'Corporate Finance & Valuation',
      'Strategic Leadership & Operations',
      'Entrepreneurship & Venture Lab',
      'Global Field Immersion',
    ],
    entryRequirements: {
      academic: 'Accredited 4-year Bachelor’s equivalent and substantive post-graduation work experience.',
      englishLanguage: 'TOEFL iBT or IELTS Academic.',
      documents: 'Essays, resume, recommendations, transcripts, and interview.',
      additional: 'GMAT or GRE score commonly requested.',
    },
    englishRequirements: 'TOEFL iBT / IELTS Academic',
    intakePeriods: ['September'],
    tuitionInfo: {
      exampleRange: 'USD $65,000 – $78,000 / year (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-mba-us-1',
        name: 'Global Executive MBA Fellowship (Demo)',
        description: 'Sample merit fellowship for international MBA candidates.',
        eligibility: 'Leadership impact and admissions profile (demo).',
      },
      {
        id: 'sch-mba-us-2',
        name: 'Venture Leadership Bursary (Demo)',
        description: 'Illustrative partial tuition scholarship.',
        eligibility: 'Admitted MBA students (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-med-educ-ny',
    name: 'MA International Education & Curriculum',
    slug: 'ma-international-education-curriculum',
    university: 'Hudson Valley College (Demo)',
    universitySlug: 'hudson-valley-college',
    country: 'United States',
    countrySlug: 'united-states',
    city: 'New York',
    degreeLevel: "Master's",
    field: 'Education',
    studyMode: 'Part-time',
    duration: '2 Years',
    popular: false,
    overview:
      'Explores global education policy, curriculum design, multilingual pedagogy, and educational leadership across international schools and universities.',
    highlights: [
      'Comparative Education Policy',
      'Curriculum Innovation & Assessment',
      'EdTech & Learning Design',
      'Applied Practicum Seminar',
    ],
    entryRequirements: {
      academic: 'Accredited Bachelor’s degree; teaching or educational leadership interest.',
      englishLanguage: 'TOEFL iBT or IELTS Academic.',
      documents: 'Transcripts, statement of purpose, CV, and two recommendations.',
      additional: 'Note: Visa rules typically require full-time enrollment for international students.',
    },
    englishRequirements: 'TOEFL iBT / IELTS Academic',
    intakePeriods: ['September', 'January'],
    tuitionInfo: {
      exampleRange: 'USD $36,000 – $48,000 / year equivalent (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-edu-us-1',
        name: 'Educators Global Impact Grant (Demo)',
        description: 'Sample tuition award for graduate education applicants.',
        eligibility: 'Academic merit and commitment to education (demo).',
      },
      {
        id: 'sch-edu-us-2',
        name: 'Hudson Graduate Scholarship (Demo)',
        description: 'Illustrative merit bursary across humanities and education.',
        eligibility: 'Admitted MA candidates (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-bfa-design-ny',
    name: 'BFA Visual & Communication Design',
    slug: 'bfa-visual-communication-design',
    university: 'Hudson Valley College (Demo)',
    universitySlug: 'hudson-valley-college',
    country: 'United States',
    countrySlug: 'united-states',
    city: 'New York',
    degreeLevel: "Bachelor's",
    field: 'Arts & Design',
    studyMode: 'Full-time',
    duration: '4 Years+',
    popular: false,
    overview:
      'Studio-focused undergraduate degree developing editorial typography, brand systems, motion graphics, and interactive digital design.',
    highlights: [
      'Editorial Typography & Layout',
      'Brand Identity Systems',
      'Interactive Digital Design',
      'Senior Portfolio Exhibition',
    ],
    entryRequirements: {
      academic: 'Secondary graduation diploma and creative readiness.',
      englishLanguage: 'TOEFL iBT / IELTS Academic / Duolingo where accepted.',
      documents: 'Transcripts, creative portfolio, artist statement, and references.',
      additional: 'Portfolio assessment is a primary selection component.',
    },
    englishRequirements: 'TOEFL iBT / IELTS Academic',
    intakePeriods: ['September', 'January'],
    tuitionInfo: {
      exampleRange: 'USD $44,000 – $56,000 / year (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-bfa-us-1',
        name: 'Creative Portfolio Merit Award (Demo)',
        description: 'Sample scholarship recognizing standout undergraduate design portfolios.',
        eligibility: 'Portfolio excellence upon admission (demo).',
      },
      {
        id: 'sch-bfa-us-2',
        name: 'New York Arts Talent Grant (Demo)',
        description: 'Illustrative partial tuition support for BFA students.',
        eligibility: 'Admitted design undergraduates (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-msc-design-milan',
    name: 'MSc Product & Spatial Design',
    slug: 'msc-product-spatial-design',
    university: 'Lombardy Polytechnic & Design (Demo)',
    universitySlug: 'lombardy-polytechnic-design',
    country: 'Italy',
    countrySlug: 'italy',
    city: 'Milan',
    degreeLevel: "Master's",
    field: 'Arts & Design',
    studyMode: 'Full-time',
    duration: '2 Years',
    popular: true,
    overview:
      'English-taught postgraduate studio in Milan examining industrial product prototyping, exhibition architecture, and sustainable material craft.',
    highlights: [
      'Industrial Product Prototyping',
      'Spatial & Exhibition Architecture',
      'Sustainable Materials Lab',
      'Italian Design Culture',
    ],
    entryRequirements: {
      academic: 'Bachelor’s degree in industrial design, architecture, or visual arts.',
      englishLanguage: 'IELTS or TOEFL B2+ certification.',
      documents: 'Transcripts, curated design portfolio, motivation letter, and CV.',
      additional: 'Pre-enrollment via national portal required for non-EU applicants.',
    },
    englishRequirements: 'IELTS / TOEFL B2+ equivalent',
    intakePeriods: ['September', 'February'],
    tuitionInfo: {
      exampleRange: '€1,500 – €4,200 / year public (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-des-it-1',
        name: 'Milan Design Merit Waiver (Demo)',
        description: 'Sample tuition waiver and accommodation stipend for top design applicants.',
        eligibility: 'Outstanding portfolio and GPA (demo).',
      },
      {
        id: 'sch-des-it-2',
        name: 'Lombardy Regional Bursary (Demo)',
        description: 'Illustrative regional student support model.',
        eligibility: 'Eligible enrolled students (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-med-bologna',
    name: 'MD Medicine & Surgery (English Track)',
    slug: 'md-medicine-surgery-english-track',
    university: 'Emilia Heritage University (Demo)',
    universitySlug: 'emilia-heritage-university',
    country: 'Italy',
    countrySlug: 'italy',
    city: 'Bologna',
    degreeLevel: "Bachelor's",
    field: 'Medicine',
    studyMode: 'Full-time',
    duration: '4 Years+',
    popular: false,
    overview:
      'Six-year single-cycle medical degree delivered in English, combining preclinical sciences with progressive clinical rotations across teaching hospitals.',
    highlights: [
      'Human Anatomy & Clinical Physiology',
      'Pathology & Diagnostics',
      'Hospital Clinical Rotations',
      'Medical Ethics & Research',
    ],
    entryRequirements: {
      academic: '12 years of schooling with biology and chemistry preparation + IMAT entrance exam.',
      englishLanguage: 'B2 English proficiency (additional Italian clinical communication learned during study).',
      documents: 'Academic transcripts, IMAT registration/score, and credential verification.',
      additional: 'Restricted national intake seat quotas apply.',
    },
    englishRequirements: 'B2 English + progressive Italian clinical skills',
    intakePeriods: ['September'],
    tuitionInfo: {
      exampleRange: '€1,000 – €3,800 / year public (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-med-it-1',
        name: 'Emilia Regional Study Grant (Demo)',
        description: 'Sample tuition waiver and living allowance for medical entrants.',
        eligibility: 'Admitted medical students meeting regional criteria (demo).',
      },
      {
        id: 'sch-med-it-2',
        name: 'Bologna Academic Excellence Grant (Demo)',
        description: 'Illustrative merit support for high IMAT scorers.',
        eligibility: 'Top entrance rank (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-mim-paris',
    name: 'Master in Management (MiM)',
    slug: 'master-in-management',
    university: 'Paris School of Global Management (Demo)',
    universitySlug: 'paris-school-of-global-management',
    country: 'France',
    countrySlug: 'france',
    city: 'Paris',
    degreeLevel: "Master's",
    field: 'Business',
    studyMode: 'Full-time',
    duration: '2 Years',
    popular: true,
    overview:
      'Flagship Grande École management program combining core corporate strategy, financial analysis, international corporate internships, and global electives.',
    highlights: [
      'Corporate Strategy & Finance',
      'International Business Law',
      'Luxury & Brand Management Electives',
      'Corporate Internship Year',
    ],
    entryRequirements: {
      academic: 'Accredited undergraduate degree across any discipline with analytical strength.',
      englishLanguage: 'IELTS or TOEFL proficiency for English track.',
      documents: 'Transcripts, essays, CV, two references, and admissions interview.',
      additional: 'GMAT or GRE score commonly requested.',
    },
    englishRequirements: 'IELTS Academic / TOEFL iBT',
    intakePeriods: ['September', 'January'],
    tuitionInfo: {
      exampleRange: '€18,000 – €25,000 / year Grande École (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-mim-fr-1',
        name: 'Paris Excellence Merit Scholarship (Demo)',
        description: 'Sample tuition reduction for incoming international MiM students.',
        eligibility: 'Academic merit and admissions interview score (demo).',
      },
      {
        id: 'sch-mim-fr-2',
        name: 'Global Diversity Bursary (Demo)',
        description: 'Illustrative partial tuition grant.',
        eligibility: 'Admitted MiM candidates (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'prog-msc-civil-delft',
    name: 'MSc Sustainable Civil Engineering',
    slug: 'msc-sustainable-civil-engineering',
    university: 'Delft Canal Polytechnic (Demo)',
    universitySlug: 'delft-canal-polytechnic',
    country: 'Netherlands',
    countrySlug: 'netherlands',
    city: 'Delft',
    degreeLevel: "Master's",
    field: 'Engineering',
    studyMode: 'Full-time',
    duration: '2 Years',
    popular: true,
    overview:
      'Focuses on hydraulic structures, coastal flood resilience, sustainable infrastructure materials, and computational structural engineering.',
    highlights: [
      'Coastal & Hydraulic Engineering',
      'Sustainable Structural Materials',
      'Computational Mechanics',
      'Multidisciplinary Design Project',
    ],
    entryRequirements: {
      academic: 'BSc in civil engineering or closely related field matching technical prerequisites.',
      englishLanguage: 'IELTS Academic (6.5+) or TOEFL iBT.',
      documents: 'Transcripts, course syllabi, motivation letter, and CV.',
      additional: 'Submitted through national Studielink plus university portal.',
    },
    englishRequirements: 'IELTS Academic / TOEFL iBT',
    intakePeriods: ['September'],
    tuitionInfo: {
      exampleRange: '€18,000 – €22,000 / year non-EU (Example / Demo Range)',
      note: 'Tuition varies by university, program and intake. Check the university’s official website for the latest tuition information.',
    },
    scholarshipInfo: [
      {
        id: 'sch-eng-nl-1',
        name: 'Delft Engineering Excellence Award (Demo)',
        description: 'Sample full or partial tuition waiver for top non-EU MSc applicants.',
        eligibility: 'Top percentile engineering BSc GPA (demo).',
      },
      {
        id: 'sch-eng-nl-2',
        name: 'Lowlands Sustainability Grant (Demo)',
        description: 'Illustrative research bursary for climate infrastructure students.',
        eligibility: 'Admitted MSc candidates (placeholder).',
      },
    ],
    website: null,
  },
];

export const PROGRAM_FILTER_OPTIONS = {
  countries: [
    'All Countries',
    'United Kingdom',
    'Canada',
    'Australia',
    'Germany',
    'United States',
    'Italy',
    'France',
    'Netherlands',
  ],
  universities: [
    'All Universities',
    ...Array.from(new Set(PROGRAMS_DATA.map((p) => p.university))).sort(),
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
  studyModes: ['All Modes', 'Full-time', 'Part-time'],
  durations: ['All Durations', '1 Year', '2 Years', '3 Years', '4 Years+'],
  intakes: ['All Intakes', 'Spring', 'Summer', 'Fall'],
  sortOptions: [
    { value: 'recommended', label: 'Relevance' },
    { value: 'name-asc', label: 'Name A–Z' },
    { value: 'name-desc', label: 'Name Z–A' },
    { value: 'university-asc', label: 'University A–Z' },
    { value: 'country-asc', label: 'Country A–Z' },
    { value: 'duration-asc', label: 'Duration' },
  ],
};

const DURATION_ORDER = {
  '1 Year': 1,
  '2 Years': 2,
  '3 Years': 3,
  '4 Years+': 4,
};

/**
 * Pure frontend filtering and sorting helper structured to mirror future GET /api/programs queries.
 */
export function filterAndSortPrograms(
  programs,
  {
    search = '',
    country = 'All Countries',
    university = 'All Universities',
    degreeLevel = 'All Levels',
    field = 'All Fields',
    studyMode = 'All Modes',
    duration = 'All Durations',
    intake = 'All Intakes',
    sortBy = 'recommended',
  }
) {
  const query = search.trim().toLowerCase();

  const filtered = programs.filter((program) => {
    const matchesSearch =
      !query ||
      program.name.toLowerCase().includes(query) ||
      program.field.toLowerCase().includes(query) ||
      program.university.toLowerCase().includes(query) ||
      program.country.toLowerCase().includes(query) ||
      program.city.toLowerCase().includes(query) ||
      program.highlights.some((h) => h.toLowerCase().includes(query));

    const matchesCountry =
      country === 'All Countries' || program.country === country;

    const matchesUniversity =
      university === 'All Universities' || program.university === university;

    const matchesDegree =
      degreeLevel === 'All Levels' || program.degreeLevel === degreeLevel;

    const matchesField = field === 'All Fields' || program.field === field;

    const matchesMode =
      studyMode === 'All Modes' || program.studyMode === studyMode;

    const matchesDuration =
      duration === 'All Durations' || program.duration === duration;

    const matchesIntake = matchesIntakePeriod(program.intakePeriods, intake);

    return (
      matchesSearch &&
      matchesCountry &&
      matchesUniversity &&
      matchesDegree &&
      matchesField &&
      matchesMode &&
      matchesDuration &&
      matchesIntake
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
    case 'university-asc':
      sorted.sort(
        (a, b) =>
          a.university.localeCompare(b.university) || a.name.localeCompare(b.name)
      );
      break;
    case 'country-asc':
      sorted.sort(
        (a, b) =>
          a.country.localeCompare(b.country) || a.name.localeCompare(b.name)
      );
      break;
    case 'duration-asc':
      sorted.sort(
        (a, b) =>
          (DURATION_ORDER[a.duration] || 99) - (DURATION_ORDER[b.duration] || 99) ||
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

export function getProgramBySlug(slug) {
  return PROGRAMS_DATA.find((program) => program.slug === slug) || null;
}

export function getRelatedPrograms(currentProgram, limit = 3) {
  if (!currentProgram) {
    return PROGRAMS_DATA.slice(0, limit);
  }

  const others = PROGRAMS_DATA.filter(
    (program) => program.slug !== currentProgram.slug
  );

  // Priority: same field + same country -> same field -> same country -> other
  const scored = others.map((program) => {
    let score = 0;
    if (program.field === currentProgram.field) score += 2;
    if (program.countrySlug === currentProgram.countrySlug) score += 1;
    return { program, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((item) => item.program);
}

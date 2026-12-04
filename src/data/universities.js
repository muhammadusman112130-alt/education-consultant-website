import ukImg from '../assets/dest-uk.jpg';
import canadaImg from '../assets/dest-canada.jpg';
import australiaImg from '../assets/dest-australia.jpg';
import germanyImg from '../assets/dest-germany.jpg';
import usaImg from '../assets/dest-usa.jpg';
import italyImg from '../assets/dest-italy.jpg';
import heroCampusImg from '../assets/hero-campus.jpg';
import uniNorthAmericaImg from '../assets/uni-north-america.jpg';
import uniAustraliaImg from '../assets/uni-australia.jpg';
import uniGermanyImg from '../assets/uni-germany.jpg';

export const UNIVERSITIES_DATA = [
  {
    id: 'uni-birmingham-demo',
    name: 'University of Birmingham (Demo)',
    slug: 'university-of-birmingham',
    country: 'United Kingdom',
    countrySlug: 'united-kingdom',
    city: 'Birmingham',
    image: ukImg,
    imageAlt: 'Historic red-brick and sandstone campus courtyard in the United Kingdom',
    logo: 'UOB',
    popular: true,
    shortDescription:
      'Demo profile: Civic Russell Group-style research campus known for computer science, engineering, and business.',
    overview:
      'This demo profile represents a comprehensive UK research university offering undergraduate, taught postgraduate, and doctoral pathways. Set across an expansive green campus with strong industry connections, it serves as an illustrative example ready to be populated with verified institution records.',
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    fields: ['Computer Science', 'Engineering', 'Business', 'Data Science', 'Medicine'],
    popularPrograms: [
      {
        id: 'prog-bham-cs',
        name: 'BSc Computer Science (Demo)',
        level: "Bachelor's",
        field: 'Computer Science',
        duration: '3 Years (Typical)',
        description:
          'Foundational software systems, algorithms, and applied computing modules.',
      },
      {
        id: 'prog-bham-ds',
        name: 'MSc Data Science & AI (Demo)',
        level: "Master's",
        field: 'Data Science',
        duration: '1 Year (Typical)',
        description:
          'Intensive postgraduate training in machine learning, statistical modeling, and analytics.',
      },
      {
        id: 'prog-bham-ib',
        name: 'MSc International Business (Demo)',
        level: "Master's",
        field: 'Business',
        duration: '1 Year (Typical)',
        description:
          'Strategic management, global trade, and corporate finance for international graduates.',
      },
    ],
    tuitionRange: '£18,000 – £32,000 / year (Typical / Example Range)',
    intakes: ['September', 'January'],
    admissionOverview: {
      academic:
        'Recognized secondary qualification (e.g., A-Levels/IB) for Bachelor’s or accredited Bachelor’s honors equivalent for Master’s.',
      englishLanguage:
        'Academic English proficiency test such as IELTS or TOEFL meeting faculty thresholds.',
      documents:
        'Academic transcripts, personal statement, references, and passport identification.',
      applicationProcess:
        'Undergraduate applications typically submit via centralized portals; postgraduate candidates apply directly by course intake.',
    },
    scholarshipInfo: [
      {
        id: 'uob-sch-1',
        name: 'Global Merit Postgraduate Award (Demo)',
        description:
          'Sample partial tuition bursary illustrating merit-based international postgraduate support.',
        eligibility: 'Holders of a strong undergraduate degree and academic offer (demo).',
      },
      {
        id: 'uob-sch-2',
        name: 'STEM Academic Excellence Grant (Demo)',
        description:
          'Example faculty award supporting incoming students in computing and engineering.',
        eligibility: 'Applicants to eligible STEM programs (placeholder criteria).',
      },
    ],
    website: null,
  },
  {
    id: 'uni-bloomsbury-demo',
    name: 'Bloomsbury School of Economics (Demo)',
    slug: 'bloomsbury-school-of-economics',
    country: 'United Kingdom',
    countrySlug: 'united-kingdom',
    city: 'London',
    image: heroCampusImg,
    imageAlt: 'Classical colonnade and modern glass academic hall in London',
    logo: 'BSE',
    popular: true,
    shortDescription:
      'Demo profile: Central London specialist institution focused on finance, economics, policy, and data analytics.',
    overview:
      'Representing an urban specialist university in central London, this demo entry highlights concentrated degrees in economics, management, public policy, and quantitative data science situated near major global employers.',
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    fields: ['Business', 'Data Science', 'Artificial Intelligence'],
    popularPrograms: [
      {
        id: 'prog-bse-fin',
        name: 'BSc Economics & Finance (Demo)',
        level: "Bachelor's",
        field: 'Business',
        duration: '3 Years (Typical)',
        description:
          'Quantitative microeconomics, financial markets, and econometrics.',
      },
      {
        id: 'prog-bse-ai',
        name: 'MSc Applied AI for Business (Demo)',
        level: "Master's",
        field: 'Artificial Intelligence',
        duration: '1 Year (Typical)',
        description:
          'Decision analytics, algorithmic governance, and applied machine intelligence.',
      },
    ],
    tuitionRange: '£22,000 – £38,000 / year (Typical / Example Range)',
    intakes: ['September'],
    admissionOverview: {
      academic:
        'Strong quantitative secondary or undergraduate record with mathematics preparation.',
      englishLanguage: 'IELTS Academic or TOEFL iBT meeting postgraduate/undergraduate bands.',
      documents: 'Transcripts, statement of purpose, two references, and CV.',
      applicationProcess: 'Direct online institutional portal with rolling or staged deadlines.',
    },
    scholarshipInfo: [
      {
        id: 'bse-sch-1',
        name: 'London Graduate Leadership Bursary (Demo)',
        description: 'Sample tuition support for international Master’s applicants.',
        eligibility: 'Demonstrated academic merit and leadership potential (demo).',
      },
      {
        id: 'bse-sch-2',
        name: 'Quantitative Research Fellowship (Demo)',
        description: 'Illustrative doctoral stipend for economics and data science research.',
        eligibility: 'PhD applicants with approved research proposals (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'uni-northbridge-toronto-demo',
    name: 'Northbridge University of Toronto (Demo)',
    slug: 'northbridge-university-of-toronto',
    country: 'Canada',
    countrySlug: 'canada',
    city: 'Toronto',
    image: uniNorthAmericaImg,
    imageAlt: 'Contemporary mass-timber and glass Canadian engineering center',
    logo: 'NBT',
    popular: true,
    shortDescription:
      'Demo profile: Major Canadian urban research institution featuring co-op computing, engineering, and life sciences.',
    overview:
      'This demo university profile models a large publicly funded Canadian research campus in Toronto. Known for interdisciplinary laboratories, paid co-op pathways, and diverse graduate research clusters, all figures shown are placeholders ready for database integration.',
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    fields: [
      'Computer Science',
      'Engineering',
      'Data Science',
      'Artificial Intelligence',
      'Business',
      'Medicine',
    ],
    popularPrograms: [
      {
        id: 'prog-nbt-cs',
        name: 'HBSc Computer Science (Co-op Demo)',
        level: "Bachelor's",
        field: 'Computer Science',
        duration: '4 Years (Typical)',
        description:
          'Algorithms, systems programming, and optional structured industry co-op terms.',
      },
      {
        id: 'prog-nbt-ai',
        name: 'MSc Machine Intelligence (Demo)',
        level: "Master's",
        field: 'Artificial Intelligence',
        duration: '2 Years (Typical)',
        description:
          'Deep learning theory, computer vision, and faculty-supervised research thesis.',
      },
      {
        id: 'prog-nbt-eng',
        name: 'MEng Mechanical & Industrial Systems (Demo)',
        level: "Master's",
        field: 'Engineering',
        duration: '1.5–2 Years (Typical)',
        description:
          'Advanced manufacturing, robotics, and engineering project leadership.',
      },
    ],
    tuitionRange: 'CAD $30,000 – $55,000 / year (Typical / Example Range)',
    intakes: ['September', 'January'],
    admissionOverview: {
      academic:
        'Competitive secondary average for Bachelor’s or 4-year Bachelor’s degree equivalent for graduate study.',
      englishLanguage: 'IELTS Academic, TOEFL iBT, or equivalent approved test.',
      documents: 'Official transcripts, statement of intent, references, and resume.',
      applicationProcess:
        'Provincial application portal for undergraduates; departmental review for graduate programs.',
    },
    scholarshipInfo: [
      {
        id: 'nbt-sch-1',
        name: 'Ontario International Entrance Award (Demo)',
        description:
          'Sample entrance scholarship illustrating automatic consideration for incoming undergraduates.',
        eligibility: 'High secondary admission average (demo criteria).',
      },
      {
        id: 'nbt-sch-2',
        name: 'Graduate Research Assistantship Package (Demo)',
        description:
          'Illustrative funding combining tuition credit and research stipend.',
        eligibility: 'Thesis-stream Master’s and PhD students (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'uni-pacific-coast-demo',
    name: 'Pacific Coast Research University (Demo)',
    slug: 'pacific-coast-research-university',
    country: 'Canada',
    countrySlug: 'canada',
    city: 'Vancouver',
    image: canadaImg,
    imageAlt: 'Canadian university library surrounded by autumn maple foliage',
    logo: 'PCR',
    popular: true,
    shortDescription:
      'Demo profile: West Coast Canadian campus recognized for sustainability, computing, and commerce.',
    overview:
      'Set along Canada’s Pacific coast, this demo institution highlights interdisciplinary study in environmental engineering, computer science, and international commerce in a vibrant multicultural city.',
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    fields: ['Computer Science', 'Engineering', 'Business', 'Data Science'],
    popularPrograms: [
      {
        id: 'prog-pcr-biz',
        name: 'BCom Global Commerce (Demo)',
        level: "Bachelor's",
        field: 'Business',
        duration: '4 Years (Typical)',
        description:
          'International trade, sustainability accounting, and organizational strategy.',
      },
      {
        id: 'prog-pcr-ds',
        name: 'MDS Master of Data Science (Demo)',
        level: "Master's",
        field: 'Data Science',
        duration: '10–12 Months (Typical)',
        description:
          'Accelerated statistical computing, visualization, and real-world data capstone.',
      },
    ],
    tuitionRange: 'CAD $26,000 – $48,000 / year (Typical / Example Range)',
    intakes: ['September', 'January', 'May'],
    admissionOverview: {
      academic:
        'Verified high school diploma or accredited undergraduate degree depending on study level.',
      englishLanguage: 'Minimum English language standard via IELTS or TOEFL.',
      documents: 'Transcripts, personal profile responses, and reference letters.',
      applicationProcess: 'Online institutional application with supporting document upload.',
    },
    scholarshipInfo: [
      {
        id: 'pcr-sch-1',
        name: 'Pacific Scholar Entrance Bursary (Demo)',
        description: 'Sample tuition offset for incoming international degree students.',
        eligibility: 'Academic excellence and community engagement (demo).',
      },
      {
        id: 'pcr-sch-2',
        name: 'Clean Tech Graduate Grant (Demo)',
        description: 'Example departmental fellowship for sustainability engineering research.',
        eligibility: 'Admitted graduate students in engineering tracks (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'uni-pacific-sandstone-demo',
    name: 'Pacific Sandstone University (Demo)',
    slug: 'pacific-sandstone-university',
    country: 'Australia',
    countrySlug: 'australia',
    city: 'Sydney',
    image: uniAustraliaImg,
    imageAlt: 'Sunlit sandstone cloisters and timber pavilion on an Australian campus',
    logo: 'PSU',
    popular: true,
    shortDescription:
      'Demo profile: Leading Sydney campus offering architecture, medicine, business, and computer science.',
    overview:
      'This demo profile represents a flagship Australian Group of Eight-style university in Sydney, pairing historic sandstone quadrangles with modern medical, computing, and design faculties.',
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    fields: ['Medicine', 'Business', 'Computer Science', 'Arts & Design', 'Engineering'],
    popularPrograms: [
      {
        id: 'prog-psu-med',
        name: 'Bachelor of Medical Science (Demo)',
        level: "Bachelor's",
        field: 'Medicine',
        duration: '3–4 Years (Typical)',
        description:
          'Human physiology, clinical research foundations, and biomedical laboratory training.',
      },
      {
        id: 'prog-psu-arch',
        name: 'Master of Architecture & Urbanism (Demo)',
        level: "Master's",
        field: 'Arts & Design',
        duration: '2 Years (Typical)',
        description:
          'Studio-led sustainable urban design and computational architecture.',
      },
    ],
    tuitionRange: 'AUD $32,000 – $52,000 / year (Typical / Example Range)',
    intakes: ['February', 'July'],
    admissionOverview: {
      academic:
        'Year 12 equivalent for Bachelor’s; recognized Bachelor’s degree and portfolio/interview where required.',
      englishLanguage: 'IELTS, PTE Academic, or TOEFL meeting Australian faculty benchmarks.',
      documents: 'Academic transcripts, passport copy, portfolio (for design), and CV.',
      applicationProcess: 'Direct application or authorized representative submission.',
    },
    scholarshipInfo: [
      {
        id: 'psu-sch-1',
        name: 'Sydney International Merit Award (Demo)',
        description: 'Sample tuition-reduction scholarship for coursework applicants.',
        eligibility: 'Strong academic standing upon offer issuance (demo).',
      },
      {
        id: 'psu-sch-2',
        name: 'Biomedical Research Doctoral Stipend (Demo)',
        description: 'Illustrative higher-degree research living allowance.',
        eligibility: 'PhD candidates with supervisor support (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'uni-yarra-valley-demo',
    name: 'Yarra Valley University (Demo)',
    slug: 'yarra-valley-university',
    country: 'Australia',
    countrySlug: 'australia',
    city: 'Melbourne',
    image: australiaImg,
    imageAlt: 'Australian sandstone campus courtyard in warm afternoon sunlight',
    logo: 'YVU',
    popular: false,
    shortDescription:
      'Demo profile: Melbourne research hub focused on data science, engineering, and global commerce.',
    overview:
      'Representing an international Melbourne campus, this demo entry emphasizes applied engineering, analytics, and collaborative industry studios in Australia’s cultural capital.',
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    fields: ['Data Science', 'Engineering', 'Business', 'Artificial Intelligence'],
    popularPrograms: [
      {
        id: 'prog-yvu-eng',
        name: 'BEng Civil & Infrastructure (Demo)',
        level: "Bachelor's",
        field: 'Engineering',
        duration: '4 Years (Typical)',
        description:
          'Structural systems, sustainable materials, and urban infrastructure engineering.',
      },
      {
        id: 'prog-yvu-ds',
        name: 'Master of Business Analytics (Demo)',
        level: "Master's",
        field: 'Data Science',
        duration: '1.5–2 Years (Typical)',
        description:
          'Predictive modeling, enterprise data pipelines, and consulting capstones.',
      },
    ],
    tuitionRange: 'AUD $29,000 – $48,000 / year (Typical / Example Range)',
    intakes: ['February', 'July'],
    admissionOverview: {
      academic: 'Equivalent secondary completion or undergraduate degree with quantitative background.',
      englishLanguage: 'IELTS or PTE Academic satisfying course-specific minimums.',
      documents: 'Certified transcripts, completion certificates, and personal statement.',
      applicationProcess: 'Online assessment followed by Confirmation of Enrolment upon acceptance.',
    },
    scholarshipInfo: [
      {
        id: 'yvu-sch-1',
        name: 'Melbourne Global Pathway Grant (Demo)',
        description: 'Sample first-year tuition credit for international students.',
        eligibility: 'Applicants meeting academic merit thresholds (demo).',
      },
      {
        id: 'yvu-sch-2',
        name: 'Engineering Innovation Bursary (Demo)',
        description: 'Example faculty scholarship for Master’s engineering entrants.',
        eligibility: 'Admitted engineering candidates (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'uni-bavaria-tech-demo',
    name: 'Bavaria Institute of Technology (Demo)',
    slug: 'bavaria-institute-of-technology',
    country: 'Germany',
    countrySlug: 'germany',
    city: 'Munich',
    image: uniGermanyImg,
    imageAlt: 'Minimalist German technical institute glass and limestone courtyard',
    logo: 'BIT',
    popular: true,
    shortDescription:
      'Demo profile: Premier Munich technical institute focused on robotics, AI, engineering, and applied sciences.',
    overview:
      'This demo profile models a leading German technical university in Munich, renowned for engineering research, robotics laboratories, and close collaboration with European technology enterprises.',
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    fields: ['Engineering', 'Computer Science', 'Artificial Intelligence', 'Data Science'],
    popularPrograms: [
      {
        id: 'prog-bit-rob',
        name: 'MSc Robotics & Autonomous Systems (Demo)',
        level: "Master's",
        field: 'Artificial Intelligence',
        duration: '2 Years (Typical)',
        description:
          'Control systems, perception algorithms, and mechatronic lab projects.',
      },
      {
        id: 'prog-bit-cs',
        name: 'MSc Informatics (Demo)',
        level: "Master's",
        field: 'Computer Science',
        duration: '2 Years (Typical)',
        description:
          'Distributed computing, software engineering, and formal verification.',
      },
    ],
    tuitionRange: '€0 – €3,000 / year public fee model (Typical / Example Range)',
    intakes: ['October', 'April'],
    admissionOverview: {
      academic:
        'Subject-matched Bachelor’s degree with verified foundational credits for Master’s admission.',
      englishLanguage:
        'IELTS/TOEFL for English-taught Master’s; TestDaF/DSH for German-taught programs.',
      documents: 'Transcripts, curriculum syllabi, motivation letter, CV, and VPD/APS where needed.',
      applicationProcess: 'Aptitude evaluation via university portal or uni-assist.',
    },
    scholarshipInfo: [
      {
        id: 'bit-sch-1',
        name: 'Bavaria STEM Excellence Stipend (Demo)',
        description: 'Sample living-cost fellowship for international engineering Master’s students.',
        eligibility: 'Top academic record and technical background (demo).',
      },
      {
        id: 'bit-sch-2',
        name: 'Munich Research Mobility Grant (Demo)',
        description: 'Example support for doctoral exchange and thesis projects.',
        eligibility: 'PhD candidates in STEM departments (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'uni-spree-berlin-demo',
    name: 'Spree Research University (Demo)',
    slug: 'spree-research-university',
    country: 'Germany',
    countrySlug: 'germany',
    city: 'Berlin',
    image: germanyImg,
    imageAlt: 'Contemporary glass and stone atrium at a university in Berlin',
    logo: 'SRU',
    popular: false,
    shortDescription:
      'Demo profile: Comprehensive Berlin university spanning economics, data science, and interdisciplinary arts.',
    overview:
      'Situated in Germany’s capital, this demo university reflects Berlin’s international startup and academic research scene, offering English- and German-taught pathways across social sciences, computing, and design.',
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    fields: ['Business', 'Data Science', 'Arts & Design', 'Computer Science'],
    popularPrograms: [
      {
        id: 'prog-sru-econ',
        name: 'MSc International Economics & Policy (Demo)',
        level: "Master's",
        field: 'Business',
        duration: '2 Years (Typical)',
        description:
          'Macroeconomic policy, European market integration, and empirical econometrics.',
      },
      {
        id: 'prog-sru-ds',
        name: 'MSc Computational Social & Data Science (Demo)',
        level: "Master's",
        field: 'Data Science',
        duration: '2 Years (Typical)',
        description:
          'Network analysis, statistical inference, and large-scale urban datasets.',
      },
    ],
    tuitionRange: '€0 – €1,500 / year semester contributions (Typical / Example Range)',
    intakes: ['October', 'April'],
    admissionOverview: {
      academic: 'Equivalent university entrance qualification or accredited Bachelor’s degree.',
      englishLanguage: 'Certified English or German proficiency depending on program language.',
      documents: 'Transcripts, CV, letter of motivation, and APS/credential verification.',
      applicationProcess: 'Submitted through institutional portal or uni-assist deadlines.',
    },
    scholarshipInfo: [
      {
        id: 'sru-sch-1',
        name: 'Berlin International Study Grant (Demo)',
        description: 'Sample semester stipend supporting incoming graduate scholars.',
        eligibility: 'Academic merit and social engagement (demo).',
      },
      {
        id: 'sru-sch-2',
        name: 'European Humanities Fellowship (Demo)',
        description: 'Illustrative funding for doctoral research in Berlin.',
        eligibility: 'Accepted PhD researchers (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'uni-cambridge-bay-demo',
    name: 'Cambridge Bay University (Demo)',
    slug: 'cambridge-bay-university',
    country: 'United States',
    countrySlug: 'united-states',
    city: 'Boston',
    image: usaImg,
    imageAlt: 'Red-brick and limestone Ivy-style university hall in Boston',
    logo: 'CBU',
    popular: true,
    shortDescription:
      'Demo profile: Boston-area research institution noted for computer science, AI, bioengineering, and finance.',
    overview:
      'Modeled on a prestigious New England research university, this demo profile showcases broad undergraduate liberal arts flexibility alongside heavily funded doctoral and Master’s laboratories in computing and life sciences.',
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    fields: [
      'Computer Science',
      'Artificial Intelligence',
      'Business',
      'Medicine',
      'Engineering',
    ],
    popularPrograms: [
      {
        id: 'prog-cbu-cs',
        name: 'BS Computer Science & AI (Demo)',
        level: "Bachelor's",
        field: 'Computer Science',
        duration: '4 Years (Typical)',
        description:
          'Core computing theory paired with interdisciplinary electives and lab research.',
      },
      {
        id: 'prog-cbu-mba',
        name: 'MBA Global Strategy & Innovation (Demo)',
        level: "Master's",
        field: 'Business',
        duration: '2 Years (Typical)',
        description:
          'Case-method leadership, venture finance, and global operations.',
      },
    ],
    tuitionRange: 'USD $42,000 – $64,000 / year (Typical / Example Range)',
    intakes: ['September', 'January'],
    admissionOverview: {
      academic:
        'Holistic review of secondary academic rigor or accredited 4-year Bachelor’s degree.',
      englishLanguage: 'TOEFL iBT or IELTS Academic meeting US university standards.',
      documents: 'Essays, recommendation letters, transcripts, and standardized test scores where applicable.',
      applicationProcess: 'Common Application / graduate departmental portal.',
    },
    scholarshipInfo: [
      {
        id: 'cbu-sch-1',
        name: 'New England Merit Fellowship (Demo)',
        description: 'Sample tuition scholarship for distinguished incoming undergraduates.',
        eligibility: 'Holistic academic and extracurricular profile (demo).',
      },
      {
        id: 'cbu-sch-2',
        name: 'Doctoral Research & Teaching Stipend (Demo)',
        description: 'Illustrative full-funding fellowship model for PhD candidates.',
        eligibility: 'Admitted doctoral scholars (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'uni-hudson-valley-demo',
    name: 'Hudson Valley College (Demo)',
    slug: 'hudson-valley-college',
    country: 'United States',
    countrySlug: 'united-states',
    city: 'New York',
    image: usaImg,
    imageAlt: 'Collegiate limestone academic hall in New York',
    logo: 'HVC',
    popular: false,
    shortDescription:
      'Demo profile: New York metropolitan university combining design, media, business, and data science.',
    overview:
      'Set in New York, this demo institution highlights urban studio learning across creative design, media strategy, quantitative finance, and applied data analytics.',
    studyLevels: ["Bachelor's", "Master's"],
    fields: ['Arts & Design', 'Business', 'Data Science'],
    popularPrograms: [
      {
        id: 'prog-hvc-des',
        name: 'BFA Communication & Spatial Design (Demo)',
        level: "Bachelor's",
        field: 'Arts & Design',
        duration: '4 Years (Typical)',
        description:
          'Visual systems, editorial typography, and interactive digital studio practice.',
      },
      {
        id: 'prog-hvc-ds',
        name: 'MS Quantitative Analytics (Demo)',
        level: "Master's",
        field: 'Data Science',
        duration: '1.5 Years (Typical)',
        description:
          'Applied statistical modeling, financial datasets, and machine learning.',
      },
    ],
    tuitionRange: 'USD $36,000 – $56,000 / year (Typical / Example Range)',
    intakes: ['September', 'January'],
    admissionOverview: {
      academic: 'Strong secondary or undergraduate academic record; creative portfolio for design.',
      englishLanguage: 'TOEFL iBT, IELTS, or Duolingo English Test where accepted.',
      documents: 'Transcripts, personal statement, portfolio (if applicable), and references.',
      applicationProcess: 'Direct online application with interview/portfolio evaluation.',
    },
    scholarshipInfo: [
      {
        id: 'hvc-sch-1',
        name: 'Manhattan Creative Talent Award (Demo)',
        description: 'Sample portfolio-based scholarship for Arts & Design entrants.',
        eligibility: 'Portfolio excellence and academic standing (demo).',
      },
      {
        id: 'hvc-sch-2',
        name: 'Urban Analytics Graduate Grant (Demo)',
        description: 'Example partial tuition award for analytics Master’s students.',
        eligibility: 'Admitted graduate students (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'uni-lombardy-polytechnic-demo',
    name: 'Lombardy Polytechnic & Design (Demo)',
    slug: 'lombardy-polytechnic-design',
    country: 'Italy',
    countrySlug: 'italy',
    city: 'Milan',
    image: italyImg,
    imageAlt: 'Historic Italian stone colonnade and terracotta courtyard in Milan',
    logo: 'LPD',
    popular: true,
    shortDescription:
      'Demo profile: Milan technical and design university celebrated for architecture, engineering, and product design.',
    overview:
      'This demo profile represents a leading Milanese polytechnic institution offering English-taught Master’s and Bachelor’s programs in architecture, industrial design, and mechanical engineering.',
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    fields: ['Arts & Design', 'Engineering', 'Computer Science'],
    popularPrograms: [
      {
        id: 'prog-lpd-des',
        name: 'MSc Product & Spatial Design (Demo)',
        level: "Master's",
        field: 'Arts & Design',
        duration: '2 Years (Typical)',
        description:
          'Material innovation, industrial prototyping, and contemporary Italian design theory.',
      },
      {
        id: 'prog-lpd-eng',
        name: 'MSc Architectural Engineering (Demo)',
        level: "Master's",
        field: 'Engineering',
        duration: '2 Years (Typical)',
        description:
          'Sustainable building envelopes, structural design, and urban regeneration.',
      },
    ],
    tuitionRange: '€1,500 – €4,200 / year public (Typical / Example Range)',
    intakes: ['September', 'February'],
    admissionOverview: {
      academic: '12 years schooling or accredited Bachelor’s degree; design portfolio for studio degrees.',
      englishLanguage: 'IELTS or TOEFL B2+ for English tracks.',
      documents: 'Transcripts, motivation letter, portfolio, CV, and pre-enrollment dossier.',
      applicationProcess: 'Institutional selection rounds followed by Universitaly pre-enrollment.',
    },
    scholarshipInfo: [
      {
        id: 'lpd-sch-1',
        name: 'Milan Design Merit Fellowship (Demo)',
        description: 'Sample tuition waiver and living allowance for top design portfolios.',
        eligibility: 'Exceptional portfolio and GPA (demo).',
      },
      {
        id: 'lpd-sch-2',
        name: 'Lombardy Regional Study Grant (Demo)',
        description: 'Illustrative need- and merit-based student support model.',
        eligibility: 'Eligible enrolled international students (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'uni-emilia-heritage-demo',
    name: 'Emilia Heritage University (Demo)',
    slug: 'emilia-heritage-university',
    country: 'Italy',
    countrySlug: 'italy',
    city: 'Bologna',
    image: italyImg,
    imageAlt: 'Sunlit Renaissance arches at an Italian university courtyard',
    logo: 'EHU',
    popular: false,
    shortDescription:
      'Demo profile: Historic Italian university offering economics, medicine, and European humanities.',
    overview:
      'Set in Bologna’s storied university quarter, this demo institution models one of Europe’s oldest academic centers with contemporary English-taught options in economics, biomedical sciences, and international studies.',
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    fields: ['Business', 'Medicine', 'Data Science'],
    popularPrograms: [
      {
        id: 'prog-ehu-econ',
        name: 'BSc Economics & Management (Demo)',
        level: "Bachelor's",
        field: 'Business',
        duration: '3 Years (Typical)',
        description: 'European economics, corporate governance, and quantitative methods.',
      },
      {
        id: 'prog-ehu-med',
        name: 'Single-Cycle Medicine & Surgery (Demo)',
        level: "Bachelor's",
        field: 'Medicine',
        duration: '6 Years (Typical)',
        description: 'English-taught medical sciences and clinical hospital rotations.',
      },
    ],
    tuitionRange: '€1,000 – €3,800 / year public (Typical / Example Range)',
    intakes: ['September'],
    admissionOverview: {
      academic: 'Secondary diploma with DoV/CIMEA verification; entrance tests for medicine.',
      englishLanguage: 'B2 English certification for English-taught programs.',
      documents: 'Academic records, motivation statement, and entrance test score.',
      applicationProcess: 'National or institutional admission portals.',
    },
    scholarshipInfo: [
      {
        id: 'ehu-sch-1',
        name: 'Bologna Academic Excellence Award (Demo)',
        description: 'Sample entrance tuition waiver for international Bachelor’s/Master’s entrants.',
        eligibility: 'High admission test scores (demo).',
      },
      {
        id: 'ehu-sch-2',
        name: 'Emilia Graduate Mobility Grant (Demo)',
        description: 'Illustrative research travel support for Master’s thesis students.',
        eligibility: 'Enrolled second-year Master’s students (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'uni-paris-management-demo',
    name: 'Paris School of Global Management (Demo)',
    slug: 'paris-school-of-global-management',
    country: 'France',
    countrySlug: 'france',
    city: 'Paris',
    image: heroCampusImg,
    imageAlt: 'Grand stone colonnades and contemporary glass academic hall in France',
    logo: 'PSG',
    popular: true,
    shortDescription:
      'Demo profile: Parisian Grande École-style business school specializing in management, finance, and luxury.',
    overview:
      'Representing an international management institution in Paris, this demo entry emphasizes Master in Management, corporate finance, and data-driven business strategy delivered in English.',
    studyLevels: ["Bachelor's", "Master's"],
    fields: ['Business', 'Data Science', 'Arts & Design'],
    popularPrograms: [
      {
        id: 'prog-psg-mim',
        name: 'Master in Management (MiM Demo)',
        level: "Master's",
        field: 'Business',
        duration: '2 Years (Typical)',
        description:
          'General management core, international corporate internship, and specialized electives.',
      },
      {
        id: 'prog-psg-ds',
        name: 'MSc Business Analytics & AI (Demo)',
        level: "Master's",
        field: 'Data Science',
        duration: '1–1.5 Years (Typical)',
        description:
          'Quantitative marketing analytics, machine learning, and executive consulting.',
      },
    ],
    tuitionRange: '€14,000 – €26,000 / year Grande École (Typical / Example Range)',
    intakes: ['September', 'January'],
    admissionOverview: {
      academic: 'Strong undergraduate record with analytical coursework.',
      englishLanguage: 'IELTS or TOEFL proficiency for English-taught programs.',
      documents: 'CV, essays, two references, transcripts, and interview assessment.',
      applicationProcess: 'Staged admission rounds with GMAT/GRE where requested.',
    },
    scholarshipInfo: [
      {
        id: 'psg-sch-1',
        name: 'Paris Excellence Merit Scholarship (Demo)',
        description: 'Sample tuition reduction for incoming international Master’s candidates.',
        eligibility: 'Academic merit and admissions interview score (demo).',
      },
      {
        id: 'psg-sch-2',
        name: 'Global Diversity Management Grant (Demo)',
        description: 'Illustrative bursary supporting underrepresented international cohorts.',
        eligibility: 'Admitted MiM or MSc candidates (placeholder).',
      },
    ],
    website: null,
  },
  {
    id: 'uni-delft-canal-demo',
    name: 'Delft Canal Polytechnic (Demo)',
    slug: 'delft-canal-polytechnic',
    country: 'Netherlands',
    countrySlug: 'netherlands',
    city: 'Delft',
    image: uniGermanyImg,
    imageAlt: 'Contemporary European glass and stone technical campus in Delft',
    logo: 'DCP',
    popular: false,
    shortDescription:
      'Demo profile: Dutch technical research university focused on civil engineering, AI, and sustainable design.',
    overview:
      'Set in the historic Dutch city of Delft, this demo technical university models problem-based engineering education in English across aerospace, water systems, computer science, and architectural technology.',
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    fields: ['Engineering', 'Computer Science', 'Artificial Intelligence', 'Arts & Design'],
    popularPrograms: [
      {
        id: 'prog-dcp-eng',
        name: 'MSc Sustainable Civil Engineering (Demo)',
        level: "Master's",
        field: 'Engineering',
        duration: '2 Years (Typical)',
        description:
          'Coastal resilience, green infrastructure, and computational structural mechanics.',
      },
      {
        id: 'prog-dcp-cs',
        name: 'BSc Computer Science & Engineering (Demo)',
        level: "Bachelor's",
        field: 'Computer Science',
        duration: '3 Years (Typical)',
        description:
          'Collaborative software engineering, machine learning, and systems architecture.',
      },
    ],
    tuitionRange: '€15,000 – €22,000 / year non-EU (Typical / Example Range)',
    intakes: ['September'],
    admissionOverview: {
      academic: 'VWO-equivalent secondary diploma or matching BSc in engineering/computing.',
      englishLanguage: 'IELTS Academic (typically 6.5+) or TOEFL iBT.',
      documents: 'Transcripts, course descriptions, motivation letter, and CV.',
      applicationProcess: 'Studielink registration paired with institutional portal upload.',
    },
    scholarshipInfo: [
      {
        id: 'dcp-sch-1',
        name: 'Delft Engineering Excellence Grant (Demo)',
        description: 'Sample full or partial tuition waiver for top non-EU MSc applicants.',
        eligibility: 'Top percentile Bachelor’s GPA and strong motivation (demo).',
      },
      {
        id: 'dcp-sch-2',
        name: 'Lowlands Sustainability Fellowship (Demo)',
        description: 'Illustrative research award for climate and infrastructure studies.',
        eligibility: 'Admitted MSc or PhD students (placeholder).',
      },
    ],
    website: null,
  },
];

// Preserved export for the Home page Featured Universities section
export const FEATURED_UNIVERSITIES = UNIVERSITIES_DATA.slice(0, 4).map((uni) => ({
  id: uni.id,
  slug: uni.slug,
  monogram: uni.logo,
  name: uni.name,
  country: uni.country,
  image: uni.image,
  imageAlt: uni.imageAlt,
  description: uni.shortDescription,
  isDemo: true,
}));

export const UNIVERSITY_FILTER_OPTIONS = {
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
  studyLevels: ['All Levels', "Bachelor's", "Master's", 'PhD'],
  fields: [
    'All Fields',
    'Computer Science',
    'Engineering',
    'Business',
    'Data Science',
    'Artificial Intelligence',
    'Medicine',
    'Arts & Design',
  ],
  cities: ['All Cities', ...Array.from(new Set(UNIVERSITIES_DATA.map((u) => u.city))).sort()],
  sortOptions: [
    { value: 'recommended', label: 'Relevance' },
    { value: 'name-asc', label: 'Name A–Z' },
    { value: 'name-desc', label: 'Name Z–A' },
    { value: 'country-asc', label: 'Country A–Z' },
  ],
};

/**
 * Pure frontend filtering and sorting helper structured to mirror future GET /api/universities queries.
 */
export function filterAndSortUniversities(
  universities,
  {
    search = '',
    country = 'All Countries',
    studyLevel = 'All Levels',
    field = 'All Fields',
    city = 'All Cities',
    sortBy = 'recommended',
  }
) {
  const query = search.trim().toLowerCase();

  const filtered = universities.filter((uni) => {
    const matchesSearch =
      !query ||
      uni.name.toLowerCase().includes(query) ||
      uni.city.toLowerCase().includes(query) ||
      uni.country.toLowerCase().includes(query) ||
      uni.fields.some((f) => f.toLowerCase().includes(query)) ||
      uni.popularPrograms.some((p) => p.name.toLowerCase().includes(query));

    const matchesCountry =
      country === 'All Countries' || uni.country === country;

    const matchesLevel =
      studyLevel === 'All Levels' || uni.studyLevels.includes(studyLevel);

    const matchesField =
      field === 'All Fields' || uni.fields.includes(field);

    const matchesCity = city === 'All Cities' || uni.city === city;

    return (
      matchesSearch &&
      matchesCountry &&
      matchesLevel &&
      matchesField &&
      matchesCity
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
    case 'recommended':
    default:
      sorted.sort((a, b) => Number(b.popular) - Number(a.popular));
      break;
  }

  return sorted;
}

export function getUniversityBySlug(slug) {
  return UNIVERSITIES_DATA.find((uni) => uni.slug === slug) || null;
}

export function getRelatedUniversities(currentUniversity, limit = 3) {
  if (!currentUniversity) {
    return UNIVERSITIES_DATA.slice(0, limit);
  }

  const others = UNIVERSITIES_DATA.filter(
    (uni) => uni.slug !== currentUniversity.slug
  );

  const sameCountry = others.filter(
    (uni) => uni.countrySlug === currentUniversity.countrySlug
  );
  const otherCountries = others.filter(
    (uni) => uni.countrySlug !== currentUniversity.countrySlug
  );

  return [...sameCountry, ...otherCountries].slice(0, limit);
}

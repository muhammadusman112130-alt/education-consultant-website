import ukImage from '../assets/dest-uk.jpg';
import canadaImage from '../assets/dest-canada.jpg';
import australiaImage from '../assets/dest-australia.jpg';
import germanyImage from '../assets/dest-germany.jpg';
import usaImage from '../assets/dest-usa.jpg';
import italyImage from '../assets/dest-italy.jpg';
import heroCampusImage from '../assets/hero-campus.jpg';
import uniNorthAmericaImage from '../assets/uni-north-america.jpg';
import uniAustraliaImage from '../assets/uni-australia.jpg';
import uniGermanyImage from '../assets/uni-germany.jpg';

export const COUNTRY_FILTER_OPTIONS = {
  regions: ['All', 'Europe', 'North America', 'Oceania'],
  studyLevels: ['All', "Bachelor's", "Master's", 'PhD'],
  popularity: ['All', 'Popular', 'Emerging'],
};

/**
 * Reusable pure filter utility designed to mirror future GET /api/countries query parameters.
 */
export function filterCountries(
  countries,
  { search = '', region = 'All', studyLevel = 'All', popularity = 'All' }
) {
  const normalizedQuery = search.trim().toLowerCase();

  return countries.filter((country) => {
    const matchesSearch =
      !normalizedQuery ||
      country.name.toLowerCase().includes(normalizedQuery) ||
      country.region.toLowerCase().includes(normalizedQuery) ||
      country.shortDescription.toLowerCase().includes(normalizedQuery);

    const matchesRegion = region === 'All' || country.region === region;

    const matchesLevel =
      studyLevel === 'All' || country.studyLevels.includes(studyLevel);

    const matchesPopularity =
      popularity === 'All' ||
      (popularity === 'Popular' && country.popular) ||
      (popularity === 'Emerging' && !country.popular);

    return matchesSearch && matchesRegion && matchesLevel && matchesPopularity;
  });
}

export function getCountryBySlug(slug) {
  return COUNTRIES_DATA.find((country) => country.slug === slug) || null;
}

export function getRelatedCountries(currentSlug, limit = 3) {
  const current = getCountryBySlug(currentSlug);
  const others = COUNTRIES_DATA.filter((country) => country.slug !== currentSlug);

  if (!current) {
    return others.slice(0, limit);
  }

  // Prioritize same-region or popular destinations first while excluding current country
  const sorted = [...others].sort((a, b) => {
    const aSameRegion = a.region === current.region ? 1 : 0;
    const bSameRegion = b.region === current.region ? 1 : 0;
    if (aSameRegion !== bSameRegion) return bSameRegion - aSameRegion;
    return Number(b.popular) - Number(a.popular);
  });

  return sorted.slice(0, limit);
}

export const COUNTRIES_DATA = [
  {
    id: 'country-uk',
    name: 'United Kingdom',
    heroTitle: 'Study in the United Kingdom',
    slug: 'united-kingdom',
    region: 'Europe',
    popular: true,
    image: ukImage,
    imageAlt: 'Sandstone cloister arches at a historic British university in the United Kingdom',
    shortDescription:
      'Russell Group institutions, concentrated one-year master’s degrees, and centuries of academic distinction.',
    overview:
      'The United Kingdom combines historic academic rigor with globally recognized qualifications. With focused three-year undergraduate honors degrees and intensive one-year postgraduate programs, students often transition into international careers faster while experiencing diverse campus communities across London, Edinburgh, Manchester, and Oxford.',
    studyEnvironment: 'Compact degree timelines, tutorial-led depth, and multicultural campuses.',
    whyStudy: [
      {
        title: 'Accelerated Degree Formats',
        description:
          'Many undergraduate honors degrees take three years and taught master’s degrees take one year (example structure; verify per course).',
      },
      {
        title: 'Research & Teaching Heritage',
        description:
          'Home to internationally ranked institutions recognized for humanities, finance, law, computing, and life sciences.',
      },
      {
        title: 'Global Career Connectivity',
        description:
          'Major academic cities connect students closely with financial, creative, and technology sectors.',
      },
    ],
    popularPrograms: [
      'Computer Science',
      'Business',
      'Engineering',
      'Data Science',
      'Artificial Intelligence',
      'Medicine',
    ],
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    tuitionRange: '£15,000 – £38,000 / year (Typical / Example Range)',
    livingCost: '£12,000 – £18,000 / year depending on city (Typical / Example Range)',
    intakes: ['September / October (Primary)', 'January (Selected Postgraduate Courses)'],
    admissionRequirements: {
      academic:
        'Recognized secondary qualification (A-Levels, IB, or equivalent) for Bachelor’s; accredited Bachelor’s degree for Master’s.',
      englishLanguage:
        'Accepted proficiency test such as IELTS Academic or TOEFL iBT meeting institution-specific band scores.',
      documents:
        'Academic transcripts, personal statement, academic/professional references, and updated CV where required.',
      other:
        'Portfolios for architecture/design or admissions tests (such as LNAT/UCAT) for specialized fields.',
    },
    visaOverview:
      'International students typically apply through the national Student Route sponsorship process after receiving an unconditional confirmation of acceptance from a licensed institution. Financial maintenance and English proficiency documentation are generally reviewed during assessment.',
    scholarshipInfo: [
      {
        id: 'uk-sch-1',
        name: 'UK Postgraduate Merit Bursary (Demo)',
        description:
          'Sample tuition-reduction award illustrating university-level merit support for taught Master’s applicants.',
        eligibility: 'Holders of strong undergraduate honors and an academic offer (sample criteria).',
      },
      {
        id: 'uk-sch-2',
        name: 'Global Leadership Fellowship (Demo)',
        description:
          'Illustrative national-style fellowship supporting future leaders pursuing one-year postgraduate study.',
        eligibility: 'Demonstrated leadership potential, work experience, and academic readiness (demo).',
      },
      {
        id: 'uk-sch-3',
        name: 'STEM Women in Research Grant (Demo)',
        description:
          'Example departmental award aimed at broadening international participation in computing and engineering.',
        eligibility: 'Applicants to eligible STEM postgraduate programs (placeholder criteria).',
      },
    ],
    universities: [
      {
        id: 'uk-uni-1',
        monogram: 'OAI',
        name: 'Oxfordshire Academic Institute (Demo)',
        city: 'Oxford',
        image: ukImage,
        imageAlt: 'Sandstone quadrangle at a British university campus',
        description:
          'Placeholder institution recognized for tutorial-based undergraduate teaching and interdisciplinary graduate research.',
      },
      {
        id: 'uk-uni-2',
        monogram: 'LSE-D',
        name: 'Bloomsbury School of Economics (Demo)',
        city: 'London',
        image: heroCampusImage,
        imageAlt: 'Classical colonnade and glass campus building in London',
        description:
          'Demo urban university specializing in economics, public policy, management, and international law.',
      },
      {
        id: 'uk-uni-3',
        monogram: 'UOE-D',
        name: 'Caledonia Royal University (Demo)',
        city: 'Edinburgh',
        image: ukImage,
        imageAlt: 'Historic stone academic courtyard in Scotland',
        description:
          'Sample research university celebrated for informatics, medicine, sustainable energy, and arts.',
      },
    ],
  },
  {
    id: 'country-canada',
    name: 'Canada',
    heroTitle: 'Study in Canada',
    slug: 'canada',
    region: 'North America',
    popular: true,
    image: canadaImage,
    imageAlt: 'Modern glass and stone Canadian university library framed by autumn foliage',
    shortDescription:
      'Publicly funded research universities, paid co-op terms, and welcoming multicultural student cities.',
    overview:
      'Canada is widely valued for its consistent quality across publicly funded institutions, safe and multicultural cities, and career-integrated learning. Many undergraduate and graduate programs incorporate co-op placements that allow students to pair classroom study with practical industry exposure.',
    studyEnvironment: 'Co-op integrated learning, research depth, and multicultural campuses.',
    whyStudy: [
      {
        title: 'Co-op & Applied Learning',
        description:
          'Numerous engineering, business, and computing programs integrate structured work terms alongside academic semesters.',
      },
      {
        title: 'Public Research Quality',
        description:
          'Universities in Toronto, Vancouver, Montreal, and Waterloo maintain strong public research funding and lab facilities.',
      },
      {
        title: 'Supportive Campus Communities',
        description:
          'Campuses provide dedicated international advising, housing orientation, and academic writing centers.',
      },
    ],
    popularPrograms: [
      'Computer Science',
      'Engineering',
      'Business',
      'Data Science',
      'Artificial Intelligence',
      'Environmental Studies',
    ],
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    tuitionRange: 'CAD $22,000 – $52,000 / year (Typical / Example Range)',
    livingCost: 'CAD $15,000 – $22,000 / year (Typical / Example Range)',
    intakes: ['September (Fall — Main)', 'January (Winter)', 'May (Summer — Limited)'],
    admissionRequirements: {
      academic:
        'Strong high school academic average for undergraduate entry; 4-year Bachelor’s equivalent for Master’s admission.',
      englishLanguage:
        'IELTS Academic, TOEFL iBT, or institutional language equivalence (French proficiency for Francophone tracks).',
      documents:
        'Official academic transcripts, statement of intent, reference letters, and resume for graduate applications.',
      other:
        'GRE/GMAT may be requested by select business or research departments.',
    },
    visaOverview:
      'International students generally apply for a federal Study Permit once accepted by a Designated Learning Institution (DLI), accompanied by proof of financial capacity, provincial attestation where applicable, and medical or biometric checks.',
    scholarshipInfo: [
      {
        id: 'ca-sch-1',
        name: 'Maple Entrance Excellence Award (Demo)',
        description:
          'Example merit-based entrance scholarship awarded automatically to high-achieving international undergraduates.',
        eligibility: 'Top secondary school academic standing upon admission (sample criteria).',
      },
      {
        id: 'ca-sch-2',
        name: 'North American Graduate Research Stipend (Demo)',
        description:
          'Illustrative funding package combining tuition support with teaching or research assistantships.',
        eligibility: 'Thesis-based Master’s and PhD candidates (placeholder criteria).',
      },
    ],
    universities: [
      {
        id: 'ca-uni-1',
        monogram: 'NBT',
        name: 'Northbridge University of Toronto (Demo)',
        city: 'Toronto',
        image: uniNorthAmericaImage,
        imageAlt: 'Contemporary glass and timber Canadian engineering center',
        description:
          'Demo flagship institution offering broad faculties across AI, commerce, life sciences, and architecture.',
      },
      {
        id: 'ca-uni-2',
        monogram: 'PBC',
        name: 'Pacific Coast Research University (Demo)',
        city: 'Vancouver',
        image: canadaImage,
        imageAlt: 'Canadian university campus surrounded by autumn maple trees',
        description:
          'Placeholder Pacific-rim university known for sustainability science, forestry, and computer engineering.',
      },
      {
        id: 'ca-uni-3',
        monogram: 'MTL',
        name: 'St. Lawrence Institute of Studies (Demo)',
        city: 'Montreal',
        image: uniNorthAmericaImage,
        imageAlt: 'Modern North American campus plaza and stone facade',
        description:
          'Demo bilingual city institution recognized for medicine, aerospace engineering, and humanities.',
      },
    ],
  },
  {
    id: 'country-australia',
    name: 'Australia',
    heroTitle: 'Study in Australia',
    slug: 'australia',
    region: 'Oceania',
    popular: true,
    image: australiaImage,
    imageAlt: 'Sunlit sandstone cloisters and courtyard at an Australian university',
    shortDescription:
      'Globally ranked Group of Eight universities combining innovation, outdoor lifestyle, and student protections.',
    overview:
      'Australia offers internationally benchmarked higher education across dynamic cities such as Melbourne, Sydney, Brisbane, and Perth. Known for research impact in healthcare, engineering, marine science, and business, Australian universities emphasize practical inquiry and strong international student support frameworks.',
    studyEnvironment: 'Innovation-led teaching, coastal lifestyle, and strong student welfare.',
    whyStudy: [
      {
        title: 'Global Ranking Presence',
        description:
          'Leading Australian institutions consistently feature in international rankings across engineering, medicine, and business.',
      },
      {
        title: 'Industry-Aligned Curricula',
        description:
          'Courses frequently integrate studio projects, clinical placements, and applied industry capstones.',
      },
      {
        title: 'Structured Student Support',
        description:
          'National education quality frameworks outline clear tuition protection and campus welfare standards.',
      },
    ],
    popularPrograms: [
      'Engineering',
      'Business',
      'Computer Science',
      'Medicine',
      'Data Science',
      'Architecture',
    ],
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    tuitionRange: 'AUD $28,000 – $50,000 / year (Typical / Example Range)',
    livingCost: 'AUD $22,000 – $29,000 / year (Typical / Example Range)',
    intakes: ['February (Semester 1 — Main)', 'July (Semester 2)'],
    admissionRequirements: {
      academic:
        'Equivalent Year 12 qualification for Bachelor’s degrees; recognized undergraduate degree for Master’s coursework or research.',
      englishLanguage:
        'IELTS, PTE Academic, or TOEFL iBT meeting university faculty thresholds.',
      documents:
        'Academic transcripts, completion certificates, passport copy, and statement of purpose where requested.',
      other:
        'Portfolio review or interview for medicine, health sciences, and design disciplines.',
    },
    visaOverview:
      'Students generally apply under the Subclass Student Visa framework using a Confirmation of Enrolment (CoE), Overseas Student Health Cover (OSHC), and genuine student statement documentation.',
    scholarshipInfo: [
      {
        id: 'au-sch-1',
        name: 'Southern Cross International Bursary (Demo)',
        description:
          'Sample partial tuition scholarship supporting incoming international coursework students.',
        eligibility: 'Strong academic merit at point of application (demo criteria).',
      },
      {
        id: 'au-sch-2',
        name: 'Pacific Research Training Fellowship (Demo)',
        description:
          'Illustrative higher-degree research stipend covering tuition offset and living allowance.',
        eligibility: 'PhD and research Master’s applicants with supervisor endorsement (sample).',
      },
    ],
    universities: [
      {
        id: 'au-uni-1',
        monogram: 'PSU',
        name: 'Pacific Sandstone University (Demo)',
        city: 'Sydney',
        image: uniAustraliaImage,
        imageAlt: 'Sandstone quadrangle and timber pavilion in Australia',
        description:
          'Demo research university renowned for architecture, law, medicine, and global business programs.',
      },
      {
        id: 'au-uni-2',
        monogram: 'MVU',
        name: 'Yarra Valley University (Demo)',
        city: 'Melbourne',
        image: australiaImage,
        imageAlt: 'Sunlit sandstone arches on an Australian university campus',
        description:
          'Placeholder institution recognized for biomedical research, urban design, and data analytics.',
      },
      {
        id: 'au-uni-3',
        monogram: 'QUT-D',
        name: 'Sunshine Coast Institute (Demo)',
        city: 'Brisbane',
        image: uniAustraliaImage,
        imageAlt: 'Modern Australian academic pavilion bathed in afternoon sunlight',
        description:
          'Sample technology-focused university offering applied robotics, aviation, and environmental engineering.',
      },
    ],
  },
  {
    id: 'country-germany',
    name: 'Germany',
    heroTitle: 'Study in Germany',
    slug: 'germany',
    region: 'Europe',
    popular: true,
    image: germanyImage,
    imageAlt: 'Minimalist glass and limestone atrium at a German research university',
    shortDescription:
      'Low-fee or tuition-free public universities, engineering excellence, and direct European industry links.',
    overview:
      'Germany stands out across continental Europe for high-caliber public universities, strong research funding, and comparatively low tuition costs at most public institutions. With a growing catalog of English-taught Master’s and Bachelor’s programs alongside world-class engineering, automotive, and tech hubs, it attracts analytical minds worldwide.',
    studyEnvironment: 'Research-driven public universities, low tuition models, and industry ties.',
    whyStudy: [
      {
        title: 'Accessible Public Tuition Models',
        description:
          'Most public universities charge only modest semester administrative fees, keeping education accessible (verify federal state rules).',
      },
      {
        title: 'STEM & Engineering Powerhouse',
        description:
          'Strong integration between technical universities, Fraunhofer-style research institutes, and European manufacturers.',
      },
      {
        title: 'Central European Mobility',
        description:
          'Living in Munich, Berlin, or Aachen connects students across the wider European academic and research area.',
      },
    ],
    popularPrograms: [
      'Engineering',
      'Computer Science',
      'Artificial Intelligence',
      'Data Science',
      'Business',
      'Natural Sciences',
    ],
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    tuitionRange: '€0 – €3,000 / year at most public universities; €10,000+ private (Example Range)',
    livingCost: '€11,000 – €14,500 / year (Typical / Example Range)',
    intakes: ['October (Winter Semester — Main)', 'April (Summer Semester)'],
    admissionRequirements: {
      academic:
        'Direct or Studienkolleg-bridged university entrance qualification (HZB) for Bachelor’s; relevant Bachelor’s with credit match for Master’s.',
      englishLanguage:
        'IELTS/TOEFL for English-taught programs; TestDaF or DSH for German-taught tracks.',
      documents:
        'Certified transcripts, APS/uni-assist verification where applicable, motivation letter, and CV.',
      other:
        'GRE or subject-specific aptitude assessments for competitive technical Master’s degrees.',
    },
    visaOverview:
      'Non-EU/EEA applicants typically apply for a German National Student Visa (or applicant visa) before arrival, presenting university admission, health insurance, and proof of financial resources (commonly via a blocked account).',
    scholarshipInfo: [
      {
        id: 'de-sch-1',
        name: 'European Academic Excellence Grant (Demo)',
        description:
          'Sample living-stipend fellowship modeled for international Master’s candidates in Germany.',
        eligibility: 'Strong undergraduate GPA and relevant academic/work background (demo).',
      },
      {
        id: 'de-sch-2',
        name: 'Bavaria STEM Research Scholarship (Demo)',
        description:
          'Illustrative institutional support for international graduate students joining engineering labs.',
        eligibility: 'Admitted students in eligible technical faculties (placeholder).',
      },
    ],
    universities: [
      {
        id: 'de-uni-1',
        monogram: 'BIT',
        name: 'Bavaria Institute of Technology (Demo)',
        city: 'Munich',
        image: uniGermanyImage,
        imageAlt: 'Minimalist German technical university glass and limestone courtyard',
        description:
          'Demo leading technical institute known for robotics, aerospace, computer science, and industrial management.',
      },
      {
        id: 'de-uni-2',
        monogram: 'HBU',
        name: 'Spree Research University (Demo)',
        city: 'Berlin',
        image: germanyImage,
        imageAlt: 'Contemporary glass atrium in Berlin',
        description:
          'Placeholder comprehensive university celebrated for economics, humanities, life sciences, and urban policy.',
      },
      {
        id: 'de-uni-3',
        monogram: 'RWT-D',
        name: 'Rhineland Technical Academy (Demo)',
        city: 'Aachen',
        image: uniGermanyImage,
        imageAlt: 'European engineering research campus plaza',
        description:
          'Sample engineering powerhouse closely connected with European mobility, energy, and manufacturing research.',
      },
    ],
  },
  {
    id: 'country-usa',
    name: 'United States',
    heroTitle: 'Study in the United States',
    slug: 'united-states',
    region: 'North America',
    popular: true,
    image: usaImage,
    imageAlt: 'Red-brick and limestone American university hall framed by autumn foliage',
    shortDescription:
      'Flexible interdisciplinary curricula, expansive research endowments, and global alumni networks.',
    overview:
      'The United States hosts one of the most diverse higher education ecosystems in the world, spanning Ivy League research universities, specialized engineering institutes, and liberal arts colleges. Undergraduates enjoy curriculum flexibility to explore interdisciplinary minors, while graduate students gain access to deep research funding and entrepreneurial hubs.',
    studyEnvironment: 'Flexible interdisciplinary choice, lab scale, and campus athletics/culture.',
    whyStudy: [
      {
        title: 'Curriculum Flexibility',
        description:
          'Undergraduate programs often allow students to explore foundational electives before finalizing a major.',
      },
      {
        title: 'Unmatched Research Scale',
        description:
          'Major research universities operate extensive laboratories, innovation incubators, and doctoral fellowships.',
      },
      {
        title: 'Diverse Institution Types',
        description:
          'Options range from intimate liberal arts colleges to sprawling metropolitan research campuses.',
      },
    ],
    popularPrograms: [
      'Computer Science',
      'Business',
      'Data Science',
      'Engineering',
      'Artificial Intelligence',
      'Medicine',
    ],
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    tuitionRange: 'USD $28,000 – $65,000 / year (Typical / Example Range)',
    livingCost: 'USD $15,000 – $24,000 / year (Typical / Example Range)',
    intakes: ['August / September (Fall — Main)', 'January (Spring)'],
    admissionRequirements: {
      academic:
        'Holistic secondary transcript review for Bachelor’s; 4-year Bachelor’s (or equivalent) for graduate entry.',
      englishLanguage:
        'TOEFL iBT, IELTS Academic, or Duolingo English Test where accepted by the institution.',
      documents:
        'Essays/personal statements, recommendation letters, activity resume, and financial certification.',
      other:
        'SAT/ACT (where required or test-optional) and GRE/GMAT for select graduate programs.',
    },
    visaOverview:
      'Admitted full-time academic students generally apply for an F-1 Student Visa after receiving Form I-20 from an SEVP-certified institution, completing SEVIS registration and a consular interview.',
    scholarshipInfo: [
      {
        id: 'us-sch-1',
        name: 'New England Presidential Merit Grant (Demo)',
        description:
          'Sample undergraduate merit award illustrating institutional tuition scholarships at private universities.',
        eligibility: 'Holistic academic and leadership profile (placeholder criteria).',
      },
      {
        id: 'us-sch-2',
        name: 'Graduate Teaching & Research Fellowship (Demo)',
        description:
          'Example funding model providing tuition remission and stipend for doctoral and research students.',
        eligibility: 'Departmental admission and assistantship selection (sample).',
      },
    ],
    universities: [
      {
        id: 'us-uni-1',
        monogram: 'NEU-D',
        name: 'Cambridge Bay University (Demo)',
        city: 'Boston',
        image: usaImage,
        imageAlt: 'Historic red-brick New England university building',
        description:
          'Demo research university noted for computer science, quantitative finance, bioengineering, and public policy.',
      },
      {
        id: 'us-uni-2',
        monogram: 'PCU-D',
        name: 'Silicon Valley Polytechnic (Demo)',
        city: 'San Francisco Bay Area',
        image: uniNorthAmericaImage,
        imageAlt: 'Modern glass and timber North American engineering building',
        description:
          'Placeholder West Coast institute focused on artificial intelligence, entrepreneurship, and clean energy.',
      },
      {
        id: 'us-uni-3',
        monogram: 'MCU-D',
        name: 'Hudson Valley College (Demo)',
        city: 'New York',
        image: usaImage,
        imageAlt: 'Collegiate limestone hall and campus lawn',
        description:
          'Sample metropolitan university combining liberal arts, media studies, and global business.',
      },
    ],
  },
  {
    id: 'country-italy',
    name: 'Italy',
    heroTitle: 'Study in Italy',
    slug: 'italy',
    region: 'Europe',
    popular: false,
    image: italyImage,
    imageAlt: 'Terracotta arches and sunlit stone colonnade at a historic Italian university',
    shortDescription:
      'Birthplace of the European university, renowned for architecture, design, economics, and English-taught degrees.',
    overview:
      'Italy pairs over nine centuries of European scholarship with contemporary English-taught degrees across Milan, Bologna, Rome, and Turin. Students benefit from rich cultural heritage, accessible public tuition bands, and world-famous studios in architecture, industrial design, fashion management, and engineering.',
    studyEnvironment: 'Historic academic cities, design heritage, and affordable public fees.',
    whyStudy: [
      {
        title: 'Design, Architecture & Culture',
        description:
          'Italian academies and polytechnics lead globally in spatial design, urbanism, fine arts, and luxury brand management.',
      },
      {
        title: 'Income-Sensitive Public Tuition',
        description:
          'Public universities often offer tiered tuition structures alongside regional need- and merit-based support.',
      },
      {
        title: 'Growing English Catalog',
        description:
          'Hundreds of Bachelor’s and Master’s degrees are delivered completely in English across major cities.',
      },
    ],
    popularPrograms: [
      'Arts & Design',
      'Architecture',
      'Business',
      'Engineering',
      'Computer Science',
      'Economics',
    ],
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    tuitionRange: '€1,000 – €4,500 / year public; €12,000+ private design schools (Example Range)',
    livingCost: '€9,500 – €14,000 / year (Typical / Example Range)',
    intakes: ['September / October (Main)', 'February (Selected Master’s)'],
    admissionRequirements: {
      academic:
        '12 years of schooling with university entrance eligibility (plus CIMEA/DoV verification); relevant Bachelor’s for Master’s.',
      englishLanguage:
        'IELTS or TOEFL B2+ level for English programs; B2 Italian for Italian-taught tracks.',
      documents:
        'Academic transcripts, motivation letter, CV, and portfolio for design/architecture degrees.',
      other:
        'Entrance exams such as TOLC or IMAT for restricted-access national programs.',
    },
    visaOverview:
      'Non-EU applicants typically complete pre-enrollment via the national Universitaly portal before applying for a Type D National Study Visa through the relevant Italian consulate.',
    scholarshipInfo: [
      {
        id: 'it-sch-1',
        name: 'Mediterranean Academic Merit Award (Demo)',
        description:
          'Sample fee-waiver and accommodation grant modeling regional DSU-style and university scholarships.',
        eligibility: 'Academic merit and documented financial profile (placeholder).',
      },
      {
        id: 'it-sch-2',
        name: 'Milan Design & Architecture Fellowship (Demo)',
        description:
          'Illustrative portfolio-based scholarship for incoming postgraduate studio students.',
        eligibility: 'Outstanding design portfolio and conditional offer (demo).',
      },
    ],
    universities: [
      {
        id: 'it-uni-1',
        monogram: 'UBG-D',
        name: 'Emilia Heritage University (Demo)',
        city: 'Bologna',
        image: italyImage,
        imageAlt: 'Historic Italian Renaissance stone colonnade courtyard',
        description:
          'Demo classic European university celebrated for law, economics, humanities, and international relations.',
      },
      {
        id: 'it-uni-2',
        monogram: 'PDM-D',
        name: 'Lombardy Polytechnic & Design (Demo)',
        city: 'Milan',
        image: uniGermanyImage,
        imageAlt: 'Modern European architectural campus courtyard',
        description:
          'Placeholder technical and design school recognized for architecture, industrial design, and engineering.',
      },
      {
        id: 'it-uni-3',
        monogram: 'USR-D',
        name: 'Tiberius Classical University (Demo)',
        city: 'Rome',
        image: italyImage,
        imageAlt: 'Sunlit terracotta courtyard in Italy',
        description:
          'Sample comprehensive university offering archaeology, physics, medicine, and European studies.',
      },
    ],
  },
  {
    id: 'country-france',
    name: 'France',
    heroTitle: 'Study in France',
    slug: 'france',
    region: 'Europe',
    popular: false,
    image: heroCampusImage,
    imageAlt: 'Classical European colonnades and contemporary glass academic hall',
    shortDescription:
      'Grandes Écoles business and engineering excellence, research tradition, and vibrant European city life.',
    overview:
      'France blends prestigious Grandes Écoles in business and engineering with accessible public research universities across Paris, Lyon, Toulouse, and Grenoble. Increasingly popular for English-taught Master’s in Management, data analytics, aerospace, and culinary/hospitality leadership, France offers deep cultural immersion alongside European career access.',
    studyEnvironment: 'Grandes Écoles prestige, public research hubs, and cultural depth.',
    whyStudy: [
      {
        title: 'Grandes Écoles Network',
        description:
          'Specialized business and engineering schools maintain strong corporate partnerships across Europe.',
      },
      {
        title: 'Strong Research & Innovation',
        description:
          'Recognized hubs in mathematics, aerospace, renewable energy, and luxury brand management.',
      },
      {
        title: 'Accessible Student Living Support',
        description:
          'Subsidized campus dining, cultural access, and student housing frameworks help balance living costs.',
      },
    ],
    popularPrograms: [
      'Business',
      'Engineering',
      'Data Science',
      'Arts & Design',
      'Computer Science',
      'International Relations',
    ],
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    tuitionRange: '€2,770 – €3,879 public; €10,000 – €25,000 Grandes Écoles (Example Range)',
    livingCost: '€10,500 – €16,000 / year (Typical / Example Range)',
    intakes: ['September (Fall — Main)', 'January / February (Selected Business Intakes)'],
    admissionRequirements: {
      academic:
        'Recognized secondary diploma for Bachelor’s; accredited undergraduate degree for Master’s or MiM programs.',
      englishLanguage:
        'IELTS/TOEFL for English tracks; DELF B2/DALF C1 for French-taught degrees.',
      documents:
        'Transcripts, CV, statement of purpose, recommendation letters, and Campus France dossier where applicable.',
      other:
        'GMAT/GRE and admissions interviews are common for leading business schools.',
    },
    visaOverview:
      'Many international applicants complete the Campus France Etudes en France procedure prior to applying for a Long-Stay Student Visa (VLS-TS), followed by online validation upon arrival.',
    scholarshipInfo: [
      {
        id: 'fr-sch-1',
        name: 'Seine Excellence Master’s Grant (Demo)',
        description:
          'Sample merit scholarship modeled for international Master’s students in engineering and management.',
        eligibility: 'Strong academic standing and institutional admission (demo).',
      },
      {
        id: 'fr-sch-2',
        name: 'Lyon Aerospace & STEM Award (Demo)',
        description:
          'Illustrative tuition reduction supporting international engineering candidates.',
        eligibility: 'Applicants to participating graduate engineering tracks (placeholder).',
      },
    ],
    universities: [
      {
        id: 'fr-uni-1',
        monogram: 'PSG-D',
        name: 'Paris School of Global Management (Demo)',
        city: 'Paris',
        image: heroCampusImage,
        imageAlt: 'Grand stone colonnade and glass campus courtyard',
        description:
          'Demo Grande École specializing in Master in Management, finance, and luxury strategy.',
      },
      {
        id: 'fr-uni-2',
        monogram: 'LYT-D',
        name: 'Rhône Institute of Engineering (Demo)',
        city: 'Lyon',
        image: uniGermanyImage,
        imageAlt: 'Modern European glass research building',
        description:
          'Placeholder technical institution focused on chemical engineering, materials, and clean mobility.',
      },
      {
        id: 'fr-uni-3',
        monogram: 'TLS-D',
        name: 'Occitanie Aerospace Academy (Demo)',
        city: 'Toulouse',
        image: germanyImage,
        imageAlt: 'Contemporary European university plaza',
        description:
          'Sample specialist institute offering aerospace systems, embedded computing, and applied mathematics.',
      },
    ],
  },
  {
    id: 'country-netherlands',
    name: 'Netherlands',
    heroTitle: 'Study in the Netherlands',
    slug: 'netherlands',
    region: 'Europe',
    popular: false,
    image: uniGermanyImage,
    imageAlt: 'Contemporary European glass and limestone university courtyard with birch trees',
    shortDescription:
      'Extensive English-taught university catalog, collaborative problem-based learning, and international outlook.',
    overview:
      'The Netherlands offers one of continental Europe’s largest selections of English-taught degrees across research universities and universities of applied sciences. Known for interactive problem-based learning, sustainability leadership, and bike-friendly university cities like Amsterdam, Delft, Rotterdam, and Utrecht, it provides a distinctly international academic culture.',
    studyEnvironment: 'Problem-based seminars, high English fluency, and sustainable cities.',
    whyStudy: [
      {
        title: 'Broad English-Taught Catalog',
        description:
          'Over two thousand English-medium undergraduate and postgraduate programs span business, tech, and social sciences.',
      },
      {
        title: 'Interactive Learning Style',
        description:
          'Small-group teamwork, case studies, and direct faculty dialogue encourage independent critical thinking.',
      },
      {
        title: 'Global Logistics & Tech Hub',
        description:
          'Strong links to European technology, water management, agriculture, and international trade organizations.',
      },
    ],
    popularPrograms: [
      'Computer Science',
      'Business',
      'Engineering',
      'Data Science',
      'Artificial Intelligence',
      'Sustainability',
    ],
    studyLevels: ["Bachelor's", "Master's", 'PhD'],
    tuitionRange: '€9,000 – €22,000 / year non-EU (Typical / Example Range)',
    livingCost: '€12,000 – €16,500 / year (Typical / Example Range)',
    intakes: ['September (Main)', 'February (Selected Programs)'],
    admissionRequirements: {
      academic:
        'Secondary diploma equivalent to Dutch VWO for research universities (or HAVO for applied sciences); matching Bachelor’s for Master’s.',
      englishLanguage:
        'IELTS Academic (typically 6.5+), TOEFL iBT, or Cambridge C1/C2 certification.',
      documents:
        'Certified transcripts, motivation letter, CV, course descriptions (syllabi) for credit checks.',
      other:
        'Numerus Fixus selection assessments for capped programs such as medicine, psychology, or computer science.',
    },
    visaOverview:
      'Universities typically initiate the MVV entry visa and residence permit (TEV procedure) on behalf of admitted non-EU/EEA students once tuition deposits and living-expense sufficiency are confirmed.',
    scholarshipInfo: [
      {
        id: 'nl-sch-1',
        name: 'Lowlands Talent Scholarship (Demo)',
        description:
          'Sample entrance grant designed to assist non-EEA students starting full-time degrees in the Netherlands.',
        eligibility: 'Outstanding academic record and non-EEA citizenship (demo criteria).',
      },
      {
        id: 'nl-sch-2',
        name: 'Delft Innovation Engineering Grant (Demo)',
        description:
          'Illustrative faculty-level tuition waiver for high-performing MSc engineering applicants.',
        eligibility: 'Top percentile undergraduate GPA and research proposal (placeholder).',
      },
    ],
    universities: [
      {
        id: 'nl-uni-1',
        monogram: 'DLF-D',
        name: 'Delft Canal Polytechnic (Demo)',
        city: 'Delft',
        image: uniGermanyImage,
        imageAlt: 'Modern European glass and stone technical campus',
        description:
          'Demo technical university acclaimed for civil engineering, sustainable architecture, and robotics.',
      },
      {
        id: 'nl-uni-2',
        monogram: 'AMS-D',
        name: 'Amstel Research University (Demo)',
        city: 'Amsterdam',
        image: germanyImage,
        imageAlt: 'Contemporary glass university atrium',
        description:
          'Placeholder comprehensive university specializing in AI, media studies, economics, and international law.',
      },
      {
        id: 'nl-uni-3',
        monogram: 'RTD-D',
        name: 'Maas School of Management (Demo)',
        city: 'Rotterdam',
        image: uniNorthAmericaImage,
        imageAlt: 'Timber and glass university building plaza',
        description:
          'Sample university celebrated for supply chain management, finance, and maritime economics.',
      },
    ],
  },
];

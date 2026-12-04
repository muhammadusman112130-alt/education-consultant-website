import blogGuideImg from '../assets/blog-guide.jpg';
import heroCampusImg from '../assets/hero-campus.jpg';
import ukImg from '../assets/dest-uk.jpg';
import canadaImg from '../assets/dest-canada.jpg';
import australiaImg from '../assets/dest-australia.jpg';
import germanyImg from '../assets/dest-germany.jpg';
import usaImg from '../assets/dest-usa.jpg';
import italyImg from '../assets/dest-italy.jpg';

export const SUCCESS_STORIES_DATA = [
  {
    id: 'story-sample-uk',
    name: 'Amara O. (Sample Story)',
    slug: 'amara-o-uk-computer-science-sample',
    country: 'United Kingdom',
    countrySlug: 'united-kingdom',
    university: 'University of Birmingham (Demo)',
    universitySlug: 'university-of-birmingham',
    program: 'MSc Computer Science',
    degreeLevel: "Master's",
    field: 'Computer Science',
    image: ukImg,
    imageAlt: 'Sandstone university courtyard in the United Kingdom',
    year: 'Sample Profile',
    featured: true,
    shortStory:
      'An illustrative example following how a computing graduate compared one-year UK Master’s tracks and prepared an organized application timeline.',
    quote:
      'Breaking the process into clear stages helped me focus on finding the right course curriculum rather than feeling overwhelmed by choices.',
    fullStory: {
      goal: 'In this sample scenario, the student wanted to build deeper specialization in distributed software systems and applied machine learning through a focused one-year postgraduate degree.',
      direction:
        'By comparing degree durations and English-taught curricula across Europe and North America, she shortlisted destinations that offered intensive Master’s coursework.',
      decision:
        'Module structure, city affordability, and clear prerequisite alignment weighed most heavily when narrowing down universities in the United Kingdom.',
      movingForward:
        'She organized certified transcripts, updated her statement of purpose to address specific computing modules, and checked official institutional deadlines early.',
      experience:
        'In this illustrative pathway, settling into seminar projects and campus computing labs quickly became the highlight of her postgraduate transition.',
      advice:
        'Start by reading full module lists rather than relying only on course titles, and keep a personal checklist of official university requirements.',
    },
  },
  {
    id: 'story-sample-canada',
    name: 'Daniel C. (Sample Story)',
    slug: 'daniel-c-canada-engineering-sample',
    country: 'Canada',
    countrySlug: 'canada',
    university: 'Northbridge University of Toronto (Demo)',
    universitySlug: 'northbridge-university-of-toronto',
    program: 'HBSc Computer Science (Co-op)',
    degreeLevel: "Bachelor's",
    field: 'Computer Science',
    image: canadaImg,
    imageAlt: 'Canadian university library framed by autumn maple foliage',
    year: 'Sample Profile',
    featured: false,
    shortStory:
      'A sample undergraduate journey illustrating how co-op work term options shaped a student’s decision to explore Canadian universities.',
    quote:
      'Seeing how practical work terms fit alongside academic semesters made comparing undergraduate programs much clearer.',
    fullStory: {
      goal: 'This sample student aimed to pursue an undergraduate computing degree that paired theoretical foundations with practical industry exposure.',
      direction:
        'He explored North American university directories to see which institutions structured formal co-op terms into four-year honors degrees.',
      decision:
        'Campus support services, multicultural city life in Toronto, and transparent prerequisite subjects guided his final shortlist.',
      movingForward:
        'He verified senior mathematics prerequisites, prepared academic records, and reviewed official admission timelines well ahead of priority dates.',
      experience:
        'In this demo storyline, joining campus engineering clubs and preparing for co-op interviews helped bridge classroom projects and real-world teamwork.',
      advice:
        'Check subject prerequisites in high school early so you do not miss required mathematics or science courses.',
    },
  },
  {
    id: 'story-sample-germany',
    name: 'Sofia M. (Sample Story)',
    slug: 'sofia-m-germany-engineering-sample',
    country: 'Germany',
    countrySlug: 'germany',
    university: 'Bavaria Institute of Technology (Demo)',
    universitySlug: 'bavaria-institute-of-technology',
    program: 'MSc Robotics & Autonomous Engineering',
    degreeLevel: "Master's",
    field: 'Engineering',
    image: germanyImg,
    imageAlt: 'Minimalist glass and limestone German research campus',
    year: 'Sample Profile',
    featured: false,
    shortStory:
      'An illustrative example of preparing module syllabi and technical prerequisites for an English-taught engineering degree in Germany.',
    quote:
      'Understanding how European technical universities evaluate undergraduate credits saved me weeks of uncertainty.',
    fullStory: {
      goal: 'In this sample story, an engineering graduate sought hands-on robotics research within a strong European STEM ecosystem.',
      direction:
        'She explored destination overviews and noticed Germany’s concentration of technical institutes and accessible public fee frameworks.',
      decision:
        'Lab focus in autonomous systems, English instruction availability, and transparent semester budgets stood out during comparison.',
      movingForward:
        'She compiled detailed course descriptions from her Bachelor’s degree and verified credential requirements directly with the target institution.',
      experience:
        'This sample pathway highlights collaborative lab work and adapting to independent German research expectations.',
      advice:
        'Keep copies of your undergraduate course syllabi—many European technical universities review subject credits in detail.',
    },
  },
  {
    id: 'story-sample-australia',
    name: 'Lucas B. (Sample Story)',
    slug: 'lucas-b-australia-medicine-sample',
    country: 'Australia',
    countrySlug: 'australia',
    university: 'Pacific Sandstone University (Demo)',
    universitySlug: 'pacific-sandstone-university',
    program: 'Bachelor of Medical Science',
    degreeLevel: "Bachelor's",
    field: 'Medicine',
    image: australiaImg,
    imageAlt: 'Sunlit sandstone cloisters at an Australian university',
    year: 'Sample Profile',
    featured: false,
    shortStory:
      'A sample profile showing how an applicant navigated Semester 1 / Semester 2 intake timing and science prerequisites in Australia.',
    quote:
      'Having a clear intake timeline helped me organize my language test and transcripts without rushing.',
    fullStory: {
      goal: 'This fictional applicant hoped to build a strong foundation in human physiology and biomedical laboratory science abroad.',
      direction:
        'He compared February and July intake schedules across Australian universities to see when foundational health science cohorts open.',
      decision:
        'Laboratory facilities, coastal city environment, and clear student welfare structures informed his preferences.',
      movingForward:
        'He confirmed English proficiency targets, prepared certified transcripts, and double-checked official health cover requirements.',
      experience:
        'In this sample example, hands-on anatomy seminars and campus orientation helped ease the move to a new hemisphere.',
      advice:
        'Pay close attention to Southern Hemisphere semester dates so your test scores are ready in time.',
    },
  },
  {
    id: 'story-sample-usa',
    name: 'Priya N. (Sample Story)',
    slug: 'priya-n-usa-business-sample',
    country: 'United States',
    countrySlug: 'united-states',
    university: 'Cambridge Bay University (Demo)',
    universitySlug: 'cambridge-bay-university',
    program: 'Master of Business Administration (MBA)',
    degreeLevel: "Master's",
    field: 'Business',
    image: usaImg,
    imageAlt: 'Red-brick and limestone American university building',
    year: 'Sample Profile',
    featured: false,
    shortStory:
      'A sample postgraduate journey exploring US case-method business education, leadership essays, and structured round planning.',
    quote:
      'Taking time to articulate my career goals clearly made every essay and interview feel much more grounded.',
    fullStory: {
      goal: 'In this illustrative story, a working professional wanted to transition into global strategy and venture leadership.',
      direction:
        'She explored US graduate management programs to compare two-year MBA curricula and field immersion offerings.',
      decision:
        'Case-study pedagogy, faculty mentorship, and Boston’s innovation ecosystem guided her final selection.',
      movingForward:
        'She planned standardized testing timelines early, reflected carefully on leadership experiences, and reviewed round deadlines.',
      experience:
        'This demo narrative reflects collaborative case teams and building an international peer network.',
      advice:
        'Give yourself enough lead time for essays and recommendations rather than targeting the very last admission round.',
    },
  },
  {
    id: 'story-sample-italy',
    name: 'Hannah K. (Sample Story)',
    slug: 'hannah-k-italy-design-sample',
    country: 'Italy',
    countrySlug: 'italy',
    university: 'Lombardy Polytechnic & Design (Demo)',
    universitySlug: 'lombardy-polytechnic-design',
    program: 'MSc Product & Spatial Design',
    degreeLevel: "Master's",
    field: 'Arts & Design',
    image: italyImg,
    imageAlt: 'Historic Italian terracotta arches and sunlit courtyard',
    year: 'Sample Profile',
    featured: false,
    shortStory:
      'A sample creative portfolio journey illustrating preparation for an English-taught design Master’s in Milan.',
    quote:
      'Curating a clear, cohesive portfolio mattered far more than including every project I had ever made.',
    fullStory: {
      goal: 'This sample student sought studio-based postgraduate study in sustainable industrial and spatial design.',
      direction:
        'She researched European design polytechnics and discovered English-taught Master’s degrees in Milan.',
      decision:
        'Material fabrication studios, design heritage, and accessible public tuition models shaped her decision.',
      movingForward:
        'She edited her design portfolio down to her strongest process-driven projects and checked official pre-enrollment dates.',
      experience:
        'In this sample storyline, studio critiques and design exhibitions across Milan provided daily creative inspiration.',
      advice:
        'Show your design thinking and process sketches in your portfolio—not only final polished renders.',
    },
  },
  {
    id: 'story-sample-ai-phd',
    name: 'Mateo V. (Sample Story)',
    slug: 'mateo-v-germany-ai-phd-sample',
    country: 'Germany',
    countrySlug: 'germany',
    university: 'Bavaria Institute of Technology (Demo)',
    universitySlug: 'bavaria-institute-of-technology',
    program: 'PhD Machine Intelligence & Systems',
    degreeLevel: 'PhD',
    field: 'Artificial Intelligence',
    image: heroCampusImg,
    imageAlt: 'Contemporary glass and stone research campus courtyard',
    year: 'Sample Profile',
    featured: false,
    shortStory:
      'A sample doctoral planning example illustrating how research proposals and supervisor alignment shape PhD applications abroad.',
    quote:
      'Reading recent papers from potential research groups made my outreach and proposal far more specific.',
    fullStory: {
      goal: 'In this sample profile, a Master’s graduate wanted to pursue doctoral research in trustworthy machine intelligence.',
      direction:
        'He reviewed European research institutes to understand how doctoral supervision and lab funding models operate.',
      decision:
        'Shared research focus with a host lab and structured doctoral colloquia stood out as top priorities.',
      movingForward:
        'He drafted a concise research proposal, summarized his Master’s thesis, and checked official institutional fellowship calendars.',
      experience:
        'This sample narrative emphasizes focused academic inquiry, peer-reviewed collaboration, and international conferences.',
      advice:
        'Tailor your doctoral research statement to the specific methods and open questions of the lab you hope to join.',
    },
  },
  {
    id: 'story-sample-data-canada',
    name: 'Noah T. (Sample Story)',
    slug: 'noah-t-canada-data-science-sample',
    country: 'Canada',
    countrySlug: 'canada',
    university: 'Pacific Coast Research University (Demo)',
    universitySlug: 'pacific-coast-research-university',
    program: 'Master of Data Science',
    degreeLevel: "Master's",
    field: 'Data Science',
    image: blogGuideImg,
    imageAlt: 'Student reviewing university brochures and notebooks by a sunlit window',
    year: 'Sample Profile',
    featured: false,
    shortStory:
      'A sample transition story showing how a mathematics graduate prepared prerequisite programming coursework for an accelerated Data Science degree.',
    quote:
      'Checking prerequisite modules early gave me time to strengthen my coding foundation before applying.',
    fullStory: {
      goal: 'This fictional candidate aimed to transition from pure mathematics into applied statistical computing and data engineering.',
      direction:
        'He explored accelerated one-year Master of Data Science options in Canada and compared course prerequisites.',
      decision:
        'Capstone industry projects and Vancouver’s balance of research and livability helped finalize his shortlist.',
      movingForward:
        'He verified linear algebra and programming prerequisites, organized references, and monitored official intake timelines.',
      experience:
        'In this sample account, collaborating on real-world data capstones turned abstract theory into practical capability.',
      advice:
        'If you are pivoting into a technical field, check prerequisite courses early and document relevant projects clearly.',
    },
  },
];

export const DEMO_TESTIMONIALS = [
  {
    id: 'demo-t-1',
    name: 'Amara O. (Demo Testimonial)',
    destination: 'United Kingdom',
    program: 'MSc Computer Science',
    quote:
      'Having a structured way to compare module focus and entry steps across UK universities made every decision feel much calmer.',
  },
  {
    id: 'demo-t-2',
    name: 'Daniel C. (Demo Testimonial)',
    destination: 'Canada',
    program: 'HBSc Computer Science (Co-op)',
    quote:
      'The step-by-step checklist helped keep transcripts, language targets, and application dates organized from the start.',
  },
  {
    id: 'demo-t-3',
    name: 'Sofia M. (Demo Testimonial)',
    destination: 'Germany',
    program: 'MSc Robotics & Autonomous Engineering',
    quote:
      'Clear guidance on researching English-taught European programs and verifying official requirements gave me real confidence.',
  },
  {
    id: 'demo-t-4',
    name: 'Hannah K. (Demo Testimonial)',
    destination: 'Italy',
    program: 'MSc Product & Spatial Design',
    quote:
      'Comparing destinations side by side showed me design-focused European options I might otherwise have overlooked.',
  },
  {
    id: 'demo-t-5',
    name: 'Priya N. (Demo Testimonial)',
    destination: 'United States',
    program: 'Master of Business Administration (MBA)',
    quote:
      'Starting with my own goals rather than a generic list made all the difference when shortlisting programs.',
  },
];

const DESTINATION_MAP = {
  UK: 'United Kingdom',
  USA: 'United States',
};

export const STORY_FILTER_OPTIONS = {
  destinations: [
    'All',
    'UK',
    'Canada',
    'Australia',
    'Germany',
    'USA',
    'Italy',
    'France',
    'Netherlands',
  ],
  studyLevels: ['All', "Bachelor's", "Master's", 'PhD'],
  fields: [
    'All',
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
};

export function getFeaturedStory(stories = SUCCESS_STORIES_DATA) {
  return stories.find((story) => story.featured) || stories[0] || null;
}

export function filterStories(
  stories,
  { search = '', destination = 'All', studyLevel = 'All', field = 'All' }
) {
  const query = search.trim().toLowerCase();
  const resolvedCountry = DESTINATION_MAP[destination] || destination;

  return stories.filter((story) => {
    const matchesSearch =
      !query ||
      story.name.toLowerCase().includes(query) ||
      story.country.toLowerCase().includes(query) ||
      story.university.toLowerCase().includes(query) ||
      story.program.toLowerCase().includes(query) ||
      story.field.toLowerCase().includes(query) ||
      story.degreeLevel.toLowerCase().includes(query) ||
      story.shortStory.toLowerCase().includes(query) ||
      story.quote.toLowerCase().includes(query) ||
      story.fullStory?.overview?.toLowerCase().includes(query);

    const matchesDestination =
      destination === 'All' || story.country === resolvedCountry;
    const matchesLevel =
      studyLevel === 'All' || story.degreeLevel === studyLevel;
    const matchesField = field === 'All' || story.field === field;

    return matchesSearch && matchesDestination && matchesLevel && matchesField;
  });
}

export function getStoryBySlug(slug) {
  return SUCCESS_STORIES_DATA.find((story) => story.slug === slug) || null;
}

export function getRelatedStories(currentStory, limit = 3) {
  if (!currentStory) {
    return SUCCESS_STORIES_DATA.slice(0, limit);
  }

  const others = SUCCESS_STORIES_DATA.filter(
    (story) => story.slug !== currentStory.slug
  );

  const scored = others.map((story) => {
    let score = 0;
    if (story.countrySlug === currentStory.countrySlug) score += 3;
    if (story.field === currentStory.field) score += 2;
    if (story.degreeLevel === currentStory.degreeLevel) score += 1;
    return { story, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((entry) => entry.story);
}

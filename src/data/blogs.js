import blogGuideImg from '../assets/blog-guide.jpg';
import heroCampusImg from '../assets/hero-campus.jpg';
import ukImg from '../assets/dest-uk.jpg';
import canadaImg from '../assets/dest-canada.jpg';
import australiaImg from '../assets/dest-australia.jpg';
import germanyImg from '../assets/dest-germany.jpg';
import usaImg from '../assets/dest-usa.jpg';
import italyImg from '../assets/dest-italy.jpg';
import uniNorthAmericaImg from '../assets/uni-north-america.jpg';
import uniAustraliaImg from '../assets/uni-australia.jpg';
import uniGermanyImg from '../assets/uni-germany.jpg';

export const BLOG_CATEGORIES = [
  'All',
  'Study Abroad',
  'Universities',
  'Programs',
  'Scholarships',
  'Admissions',
  'Visa Guidance',
  'Student Life',
  'Career & Future',
];

export const BLOGS_DATA = [
  {
    id: 'blog-choose-destination',
    title: 'How to Choose the Right Study Abroad Destination',
    slug: 'how-to-choose-the-right-study-destination',
    category: 'Study Abroad',
    excerpt:
      'Evaluate curriculum structure, language requirements, tuition models, and post-study environments before narrowing down your destination shortlist.',
    image: blogGuideImg,
    imageAlt: 'International student comparing university maps and prospectuses at a sunlit desk',
    author: 'EDUVERSE Editorial Team',
    publishedDate: 'November 18, 2026',
    readTime: '6 min read',
    tags: ['Study Destinations', 'Planning', 'Academic Fit'],
    featured: true,
    requiresVerificationNotice: false,
    content: [
      {
        type: 'paragraph',
        text: 'Selecting a country is often the single most consequential decision in an international education journey. Rather than starting with headline popularity, strong applicants begin by aligning academic structure, language expectations, and everyday living conditions with their personal goals.',
      },
      {
        type: 'heading',
        text: '1. Compare Degree Structure and Duration',
      },
      {
        type: 'paragraph',
        text: 'Degree timelines vary noticeably across regions. For example, many taught Master’s degrees in the United Kingdom run for one intensive year, while North American and continental European postgraduate programs frequently span two years with expanded research or co-op components.',
      },
      {
        type: 'heading',
        text: '2. Weigh Language and Campus Culture',
      },
      {
        type: 'list',
        items: [
          'Confirm whether your preferred degree is delivered fully in English or requires local language proficiency.',
          'Consider city scale: major metropolitan hubs offer broad industry access, while smaller university towns often foster tight-knit campus communities.',
          'Review how teaching styles differ between tutorial-led seminars, studio critiques, and large research lectures.',
        ],
      },
      {
        type: 'heading',
        text: '3. Look at Long-Term Academic and Career Alignment',
      },
      {
        type: 'paragraph',
        text: 'Check how recognized degrees in your field connect with industry internships, research labs, or licensing pathways. Exploring destination overviews side by side will quickly reveal two or three standout fits.',
      },
      {
        type: 'links',
        heading: 'Continue Exploring',
        items: [
          { label: 'Explore Study Destinations', to: '/countries' },
          { label: 'Read the Study Abroad Process', to: '/study-abroad' },
        ],
      },
    ],
  },
  {
    id: 'blog-before-applying',
    title: 'What to Consider Before Applying Abroad',
    slug: 'what-to-consider-before-applying-abroad',
    category: 'Admissions',
    excerpt:
      'A structured checklist covering academic transcripts, referee timelines, personal statements, and verification steps before submitting applications.',
    image: heroCampusImg,
    imageAlt: 'International university courtyard colonnades in warm afternoon light',
    author: 'Admissions Advisory Desk',
    publishedDate: 'November 12, 2026',
    readTime: '5 min read',
    tags: ['Admissions', 'Checklist', 'Applications'],
    featured: false,
    requiresVerificationNotice: true,
    content: [
      {
        type: 'paragraph',
        text: 'Strong international applications are rarely assembled at the last minute. Building a realistic preparation schedule several months ahead of priority cut-offs reduces avoidable administrative stress and allows time to refine essays and portfolios.',
      },
      {
        type: 'heading',
        text: 'Confirm Academic Equivalency Early',
      },
      {
        type: 'paragraph',
        text: 'Every country evaluates secondary diplomas and undergraduate transcripts differently. Some destinations rely on centralized credential checks, while others review module-by-module syllabi directly at the faculty level.',
      },
      {
        type: 'heading',
        text: 'Core Materials to Organize',
      },
      {
        type: 'list',
        items: [
          'Certified academic transcripts and degree certificates (with official translations if needed).',
          'Language proficiency test scores matching faculty-specific minimums.',
          'Thoughtful statement of purpose tailored to each institution rather than a generic template.',
          'Academic or professional reference letters requested well in advance.',
        ],
      },
      {
        type: 'links',
        heading: 'Helpful Resources',
        items: [
          { label: 'View Application Checklist', to: '/study-abroad' },
          { label: 'Browse Degree Programs', to: '/programs' },
        ],
      },
    ],
  },
  {
    id: 'blog-university-intakes',
    title: 'Understanding University Intakes',
    slug: 'understanding-university-intakes',
    category: 'Admissions',
    excerpt:
      'Compare Fall, Spring, and Summer admission cycles across the UK, North America, Australia, and continental Europe.',
    image: italyImg,
    imageAlt: 'Sunlit European university stone arches and courtyard',
    author: 'EDUVERSE Editorial Team',
    publishedDate: 'November 05, 2026',
    readTime: '5 min read',
    tags: ['Intakes', 'Deadlines', 'Planning'],
    featured: false,
    requiresVerificationNotice: true,
    content: [
      {
        type: 'paragraph',
        text: 'Unlike domestic school calendars, international higher education operates across distinct entry windows. Understanding when programs open—and which intakes carry the widest course selection—helps you time tests and applications effectively.',
      },
      {
        type: 'heading',
        text: 'Main Global Intake Patterns',
      },
      {
        type: 'list',
        items: [
          'Fall / Autumn (September–October): Typically the primary intake across Europe, the UK, and North America with the fullest catalog of programs.',
          'Spring / Winter (January–February): Major entry window in Australia and a secondary intake for selected degrees in the UK, Canada, and the US.',
          'Summer (April–May): Offered selectively by specific faculties, research tracks, or German summer semesters.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Always check whether scholarship deadlines close earlier than general course admission cut-offs, as merit funding often follows priority rounds.',
      },
      {
        type: 'links',
        heading: 'Plan Your Timeline',
        items: [
          { label: 'Explore Programs by Duration', to: '/programs' },
          { label: 'Book a Free Consultation', to: '/consultation' },
        ],
      },
    ],
  },
  {
    id: 'blog-choosing-university',
    title: 'What to Consider Before Choosing a University',
    slug: 'what-to-consider-before-choosing-a-university',
    category: 'Universities',
    excerpt:
      'Look beyond headline league tables to assess departmental strengths, campus resources, city environment, and student support.',
    image: ukImg,
    imageAlt: 'Historic sandstone cloisters at a British university',
    author: 'Academic Strategy Team',
    publishedDate: 'October 29, 2026',
    readTime: '6 min read',
    tags: ['Universities', 'Shortlisting', 'Research'],
    featured: false,
    requiresVerificationNotice: false,
    content: [
      {
        type: 'paragraph',
        text: 'Headline university rankings rarely tell the full story for an individual student. A balanced shortlist weighs departmental reputation in your exact field alongside teaching style, campus culture, and everyday affordability.',
      },
      {
        type: 'heading',
        text: 'Questions Worth Asking During Research',
      },
      {
        type: 'list',
        items: [
          'Does the department emphasize theoretical research, studio practice, or applied co-op work placements?',
          'How accessible are academic advisors, career centers, and international student offices?',
          'Does the surrounding city match your preferred pace of life and living budget?',
        ],
      },
      {
        type: 'links',
        heading: 'Explore Institutions',
        items: [{ label: 'Browse Universities Directory', to: '/universities' }],
      },
    ],
  },
  {
    id: 'blog-bachelors-vs-masters',
    title: "Bachelor's vs Master's Abroad: Key Differences to Weigh",
    slug: 'bachelors-vs-masters-abroad',
    category: 'Programs',
    excerpt:
      'Compare commitment length, entry prerequisites, academic independence, and funding dynamics between undergraduate and postgraduate study abroad.',
    image: canadaImg,
    imageAlt: 'Contemporary glass and stone Canadian university library',
    author: 'EDUVERSE Editorial Team',
    publishedDate: 'October 22, 2026',
    readTime: '5 min read',
    tags: ['Programs', "Bachelor's", "Master's"],
    featured: false,
    requiresVerificationNotice: false,
    content: [
      {
        type: 'paragraph',
        text: 'Studying abroad as an undergraduate offers three to four years of foundational immersion, while a Master’s abroad delivers concentrated specialization over one to two years. Both pathways bring distinct advantages depending on your academic stage.',
      },
      {
        type: 'heading',
        text: 'Comparing Academic Focus and Commitment',
      },
      {
        type: 'paragraph',
        text: 'Undergraduate degrees emphasize broad disciplinary grounding and campus integration, whereas postgraduate study assumes independent research habits and sharper career specialization.',
      },
      {
        type: 'links',
        heading: 'Compare Degrees',
        items: [{ label: 'Filter Programs by Degree Level', to: '/programs' }],
      },
    ],
  },
  {
    id: 'blog-scholarships-fund-studies',
    title: 'How Scholarships Can Help Fund Your Studies',
    slug: 'how-scholarships-can-help-fund-your-studies',
    category: 'Scholarships',
    excerpt:
      'Understand the difference between merit waivers, need-based grants, and research fellowships—and why early preparation matters.',
    image: australiaImg,
    imageAlt: 'Sunlit sandstone arches at an Australian campus',
    author: 'Funding Advisory Desk',
    publishedDate: 'October 14, 2026',
    readTime: '6 min read',
    tags: ['Scholarships', 'Funding', 'Financial Planning'],
    featured: false,
    requiresVerificationNotice: true,
    content: [
      {
        type: 'paragraph',
        text: 'Scholarships can meaningfully reduce the cost of international study, ranging from partial first-year tuition credits to comprehensive research stipends. However, funding structures vary dramatically by country and institution.',
      },
      {
        type: 'heading',
        text: 'Common Funding Categories',
      },
      {
        type: 'list',
        items: [
          'Merit-Based Awards: Assessed on academic grades, portfolios, or leadership profiles.',
          'Tuition Support & Entrance Credits: Partial reductions applied directly to annual tuition invoices.',
          'Research Assistantships & Fellowships: Common in thesis-based Master’s and PhD tracks.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Because scholarship pools are competitive and never guaranteed, treat external or university funding as one piece of a realistic overall financial plan.',
      },
      {
        type: 'links',
        heading: 'Explore Funding Options',
        items: [{ label: 'View Scholarships Directory', to: '/scholarships' }],
      },
    ],
  },
  {
    id: 'blog-prepare-applications',
    title: 'How to Prepare for University Applications',
    slug: 'how-to-prepare-for-university-applications',
    category: 'Admissions',
    excerpt:
      'Turn scattered notes into cohesive statements of purpose, structured resumes, and verified academic dossiers.',
    image: uniNorthAmericaImg,
    imageAlt: 'Modern glass and mass-timber university building plaza',
    author: 'Admissions Advisory Desk',
    publishedDate: 'October 06, 2026',
    readTime: '7 min read',
    tags: ['Applications', 'Statement of Purpose', 'Documents'],
    featured: false,
    requiresVerificationNotice: true,
    content: [
      {
        type: 'paragraph',
        text: 'Admissions committees read hundreds of files each cycle. Clarity, authenticity, and accurate alignment with the chosen curriculum distinguish thoughtful applications from generic templates.',
      },
      {
        type: 'heading',
        text: 'Writing a Focused Statement of Purpose',
      },
      {
        type: 'paragraph',
        text: 'Explain why your academic background prepares you for the specific modules offered by that department, rather than relying on broad generalizations about a country or city.',
      },
    ],
  },
  {
    id: 'blog-compare-programs',
    title: 'How to Compare Study Programs Beyond the Degree Title',
    slug: 'how-to-compare-study-programs',
    category: 'Programs',
    excerpt:
      'Two degrees with identical titles can teach completely different skills. Learn how to evaluate module syllabi, assessment methods, and capstone options.',
    image: uniGermanyImg,
    imageAlt: 'Minimalist glass and stone technical institute courtyard',
    author: 'Academic Strategy Team',
    publishedDate: 'September 28, 2026',
    readTime: '5 min read',
    tags: ['Programs', 'Curriculum', 'Comparison'],
    featured: false,
    requiresVerificationNotice: false,
    content: [
      {
        type: 'paragraph',
        text: 'A Master of Data Science in one department may lean heavily toward statistical mathematics, while another emphasizes cloud engineering or business consulting. Reading module catalogs side by side prevents surprises after enrollment.',
      },
      {
        type: 'list',
        items: [
          'Check compulsory vs. elective module balance.',
          'Review whether assessment relies on exams, coursework, or studio/lab projects.',
          'Verify whether an internship or thesis semester is included.',
        ],
      },
      {
        type: 'links',
        heading: 'Browse Programs',
        items: [{ label: 'Explore Study Programs', to: '/programs' }],
      },
    ],
  },
  {
    id: 'blog-common-mistakes',
    title: 'Common Mistakes Students Make When Applying Abroad',
    slug: 'common-mistakes-students-make-when-applying-abroad',
    category: 'Admissions',
    excerpt:
      'Avoid rushed document translations, overlooked prerequisite credits, and last-minute language test scheduling.',
    image: usaImg,
    imageAlt: 'Red-brick and limestone university hall with autumn trees',
    author: 'Admissions Advisory Desk',
    publishedDate: 'September 19, 2026',
    readTime: '5 min read',
    tags: ['Admissions', 'Mistakes', 'Preparation'],
    featured: false,
    requiresVerificationNotice: true,
    content: [
      {
        type: 'paragraph',
        text: 'Even academically strong applicants occasionally face delays because of avoidable administrative oversights—such as missing course syllabi, unverified transcripts, or waiting too long to schedule English proficiency tests.',
      },
      {
        type: 'list',
        items: [
          'Underestimating time needed for credential evaluations or notarized translations.',
          'Sending identical personal statements across universities with different program focus.',
          'Missing earlier priority rounds tied to scholarships or capped programs.',
        ],
      },
    ],
  },
  {
    id: 'blog-research-university',
    title: 'How to Research a University Before Applying',
    slug: 'how-to-research-a-university-before-applying',
    category: 'Universities',
    excerpt:
      'Use official faculty directories, course handbooks, and campus student services pages to evaluate fit objectively.',
    image: germanyImg,
    imageAlt: 'Contemporary European glass atrium at a research university',
    author: 'Academic Strategy Team',
    publishedDate: 'September 10, 2026',
    readTime: '5 min read',
    tags: ['Universities', 'Research', 'Faculty'],
    featured: false,
    requiresVerificationNotice: false,
    content: [
      {
        type: 'paragraph',
        text: 'Reliable university research starts directly on official departmental pages. Reviewing faculty research areas, lab facilities, and graduate career reports reveals far more than third-party summary blogs.',
      },
      {
        type: 'links',
        heading: 'Discover Institutions',
        items: [{ label: 'Explore Universities', to: '/universities' }],
      },
    ],
  },
  {
    id: 'blog-budget-planning',
    title: 'What to Consider When Planning Your Study Abroad Budget',
    slug: 'what-to-consider-when-planning-your-study-abroad-budget',
    category: 'Study Abroad',
    excerpt:
      'Account for tuition deposits, accommodation, health insurance, travel, and city living variations when building a realistic study budget.',
    image: uniAustraliaImg,
    imageAlt: 'Sandstone quadrangle and timber pavilion in afternoon light',
    author: 'Funding Advisory Desk',
    publishedDate: 'September 02, 2026',
    readTime: '6 min read',
    tags: ['Budget', 'Tuition', 'Living Cost'],
    featured: false,
    requiresVerificationNotice: true,
    content: [
      {
        type: 'paragraph',
        text: 'Tuition fees represent only one part of an international education budget. Housing deposits, mandatory student health cover, local transit, academic supplies, and currency fluctuations all shape total annual expenses.',
      },
      {
        type: 'paragraph',
        text: 'Because institutional fees and immigration financial-proof requirements change annually, always confirm current official figures before making binding commitments.',
      },
    ],
  },
  {
    id: 'blog-visa-preparation',
    title: 'Approaching Student Visa Preparation with Official Sources',
    slug: 'approaching-student-visa-preparation-with-official-sources',
    category: 'Visa Guidance',
    excerpt:
      'Why relying solely on official government immigration portals, early financial documentation, and accurate timelines protects your departure plan.',
    image: heroCampusImg,
    imageAlt: 'Graduate students walking across an international university courtyard',
    author: 'EDUVERSE Editorial Team',
    publishedDate: 'August 25, 2026',
    readTime: '5 min read',
    tags: ['Visa Guidance', 'Official Sources', 'Pre-Departure'],
    featured: false,
    requiresVerificationNotice: true,
    content: [
      {
        type: 'paragraph',
        text: 'Student visa frameworks differ markedly from country to country and can be updated at short notice. Once you accept an admission offer, your primary reference should always be the destination country’s official immigration authority.',
      },
      {
        type: 'list',
        items: [
          'Wait for official confirmation documents (such as CAS, I-20, CoE, or LOA) before starting formal filings.',
          'Check biometric appointment lead times and peak summer consular processing windows.',
          'Never rely on informal forum rumors over published government guidance.',
        ],
      },
    ],
  },
  {
    id: 'blog-student-life-abroad',
    title: 'Adjusting to Academic Culture & Student Life Abroad',
    slug: 'adjusting-to-academic-culture-student-life-abroad',
    category: 'Student Life',
    excerpt:
      'Navigate seminar participation, academic integrity standards, student housing, and building a supportive community in a new city.',
    image: blogGuideImg,
    imageAlt: 'Student organizing academic notes beside a sunlit window',
    author: 'Student Experience Desk',
    publishedDate: 'August 14, 2026',
    readTime: '5 min read',
    tags: ['Student Life', 'Campus Culture', 'Orientation'],
    featured: false,
    requiresVerificationNotice: false,
    content: [
      {
        type: 'paragraph',
        text: 'Transitioning to university life abroad involves more than packing a suitcase. Academic conventions around independent reading, citation standards, and seminar debate can feel unfamiliar at first—making early orientation sessions and campus societies especially valuable.',
      },
      {
        type: 'paragraph',
        text: 'Attending departmental welcome events, joining student clubs, and utilizing university writing or counseling centers helps build confidence quickly during your first semester.',
      },
    ],
  },
  {
    id: 'blog-career-readiness',
    title: 'Building Global Career Readiness During Your Degree',
    slug: 'building-global-career-readiness-during-your-degree',
    category: 'Career & Future',
    excerpt:
      'Make the most of university career centers, applied research projects, and alumni networks from your very first semester abroad.',
    image: canadaImg,
    imageAlt: 'Modern Canadian university campus surrounded by autumn foliage',
    author: 'Career Advisory Team',
    publishedDate: 'August 03, 2026',
    readTime: '5 min read',
    tags: ['Career & Future', 'Internships', 'Alumni'],
    featured: false,
    requiresVerificationNotice: false,
    content: [
      {
        type: 'paragraph',
        text: 'Career preparation abroad begins long before graduation week. Engaging early with university career services, faculty research projects, and alumni mentoring turns classroom learning into tangible professional readiness.',
      },
      {
        type: 'links',
        heading: 'Plan Your Next Step',
        items: [{ label: 'Book a Free Consultation', to: '/consultation' }],
      },
    ],
  },
];

// Preserved export for Home page BlogSection (linked to real slugs in BLOGS_DATA)
export const BLOG_ARTICLES = [
  BLOGS_DATA[0],
  BLOGS_DATA[1],
  BLOGS_DATA[2],
].map((article) => ({
  id: article.id,
  slug: article.slug,
  category: article.category,
  title: article.title,
  excerpt: article.excerpt,
  image: article.image,
  imageAlt: article.imageAlt,
}));

export function getFeaturedBlog(blogs = BLOGS_DATA) {
  return blogs.find((blog) => blog.featured) || blogs[0] || null;
}

export const BLOG_SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'name-asc', label: 'Title A–Z' },
];

export function filterBlogs(blogs, { search = '', category = 'All' }) {
  const query = search.trim().toLowerCase();

  return blogs.filter((blog) => {
    const matchesCategory = category === 'All' || blog.category === category;

    const matchesSearch =
      !query ||
      blog.title.toLowerCase().includes(query) ||
      blog.category.toLowerCase().includes(query) ||
      blog.excerpt.toLowerCase().includes(query) ||
      blog.tags.some((tag) => tag.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });
}

export function filterAndSortBlogs(
  blogs,
  { search = '', category = 'All', sortBy = 'newest' }
) {
  const filtered = filterBlogs(blogs, { search, category });
  const sorted = [...filtered];

  switch (sortBy) {
    case 'oldest':
      sorted.sort(
        (a, b) =>
          (Date.parse(a.publishedDate) || 0) - (Date.parse(b.publishedDate) || 0)
      );
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'newest':
    default:
      sorted.sort(
        (a, b) =>
          (Date.parse(b.publishedDate) || 0) - (Date.parse(a.publishedDate) || 0)
      );
      break;
  }

  return sorted;
}

export function getBlogBySlug(slug) {
  return BLOGS_DATA.find((blog) => blog.slug === slug) || null;
}

export function getRelatedBlogs(currentBlog, limit = 3) {
  if (!currentBlog) {
    return BLOGS_DATA.slice(0, limit);
  }

  const others = BLOGS_DATA.filter((blog) => blog.slug !== currentBlog.slug);

  // Priority: 1. Same category, 2. Matching tags, 3. Other relevant articles
  const scored = others.map((blog) => {
    let score = 0;
    if (blog.category === currentBlog.category) score += 4;
    const sharedTags = blog.tags.filter((tag) =>
      currentBlog.tags.includes(tag)
    ).length;
    score += sharedTags * 2;
    return { blog, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((entry) => entry.blog);
}

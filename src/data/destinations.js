import ukImage from '../assets/dest-uk.jpg';
import canadaImage from '../assets/dest-canada.jpg';
import australiaImage from '../assets/dest-australia.jpg';
import germanyImage from '../assets/dest-germany.jpg';
import usaImage from '../assets/dest-usa.jpg';
import italyImage from '../assets/dest-italy.jpg';

export const STUDY_DESTINATIONS = [
  {
    id: 'uk',
    slug: 'united-kingdom',
    name: 'United Kingdom',
    shortLabel: 'UK',
    image: ukImage,
    imageAlt: 'Historic sandstone cloisters at a British university campus in the United Kingdom',
    description:
      'Russell Group heritage, focused one-year master’s programs, and globally respected degrees across London, Oxford, and Edinburgh.',
  },
  {
    id: 'canada',
    slug: 'canada',
    name: 'Canada',
    shortLabel: 'Canada',
    image: canadaImage,
    imageAlt: 'Modern glass and stone Canadian university library framed by autumn foliage',
    description:
      'Research-intensive universities, practical co-op work terms, and welcoming multicultural campuses with clear post-study pathways.',
  },
  {
    id: 'australia',
    slug: 'australia',
    name: 'Australia',
    shortLabel: 'Australia',
    image: australiaImage,
    imageAlt: 'Sunlit sandstone arches and contemporary courtyard at an Australian university',
    description:
      'Top-ranked Group of Eight institutions offering innovation-led curricula, vibrant coastal cities, and strong student support.',
  },
  {
    id: 'germany',
    slug: 'germany',
    name: 'Germany',
    shortLabel: 'Germany',
    image: germanyImage,
    imageAlt: 'Minimalist glass and limestone atrium at a German technical research university',
    description:
      'Tuition-free or low-fee public universities, world-leading STEM and engineering research, and close ties to European industry.',
  },
  {
    id: 'usa',
    slug: 'united-states',
    name: 'United States',
    shortLabel: 'USA',
    image: usaImage,
    imageAlt: 'Red-brick and limestone American university hall framed by autumn trees',
    description:
      'Flexible liberal arts and graduate research ecosystems offering unmatched campus resources, funding depth, and global alumni networks.',
  },
  {
    id: 'italy',
    slug: 'italy',
    name: 'Italy',
    shortLabel: 'Italy',
    image: italyImage,
    imageAlt: 'Historic terracotta arches and stone colonnade at an Italian university courtyard',
    description:
      'Centuries-old European academic tradition paired with renowned English-taught programs in architecture, design, economics, and sciences.',
  },
];

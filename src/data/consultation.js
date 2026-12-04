import { COUNTRIES_DATA } from './countries';
import { UNIVERSITIES_DATA } from './universities';
import { PROGRAMS_DATA } from './programs';

export const CONSULTATION_INTRO_STEPS = [
  {
    number: '01',
    title: 'Submit Your Details',
    description:
      'Tell us about your education, interests, preferred destination, and study plans.',
  },
  {
    number: '02',
    title: 'We Review Your Request',
    description:
      'Your information can be reviewed by the consultancy team to understand what kind of guidance you need.',
  },
  {
    number: '03',
    title: 'Get Guidance',
    description:
      'A consultant can contact you through the provided contact details to discuss the next steps.',
  },
];

export const FORM_PROGRESS_STEPS = [
  { id: 'section-personal', number: '01', label: 'Personal' },
  { id: 'section-academic', number: '02', label: 'Academic' },
  { id: 'section-preferences', number: '03', label: 'Preferences' },
  { id: 'section-consultation', number: '04', label: 'Consultation' },
];

export const CONSULTATION_OPTIONS = {
  educationLevels: [
    'Intermediate / A-Level',
    "Bachelor's",
    "Master's",
    'PhD',
    'Other',
  ],
  destinations: [
    'UK',
    'Canada',
    'Australia',
    'Germany',
    'USA',
    'Italy',
    'France',
    'Netherlands',
    'Not Sure Yet',
  ],
  preferredDegreeLevels: ["Bachelor's", "Master's", 'PhD', 'Not Sure Yet'],
  preferredFields: [
    'Computer Science',
    'Artificial Intelligence',
    'Data Science',
    'Engineering',
    'Business',
    'Medicine',
    'Law',
    'Arts & Design',
    'Education',
    'Other',
    'Not Sure Yet',
  ],
  intakes: ['Spring', 'Summer', 'Fall / Autumn', 'Not Sure Yet'],
  budgets: [
    'Under $10,000',
    '$10,000 – $20,000',
    '$20,000 – $30,000',
    '$30,000+',
    'Not Sure Yet',
  ],
  assistanceItems: [
    'Choosing a Country',
    'University Selection',
    'Program Selection',
    'Scholarship Guidance',
    'Admission Guidance',
    'Visa Guidance',
    'General Study Abroad Guidance',
    'Not Sure Yet',
  ],
};

export const SIDEBAR_EXPLORE_ITEMS = [
  'Study Destinations',
  'Universities',
  'Programs',
  'Scholarships',
  'Admission Process',
  'Visa Guidance',
  'Study Abroad Planning',
];

export const BEFORE_YOU_SUBMIT_POINTS = [
  'Requirements vary by university and program.',
  'Scholarship availability can change.',
  'Admission deadlines can change.',
  'Visa requirements can change.',
  'Important information should always be verified through official sources.',
];

export const INITIAL_CONSULTATION_FORM = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  educationLevel: '',
  degree: '',
  fieldOfStudy: '',
  graduationYear: '',
  cgpaOrPercentage: '',
  preferredDestinations: [],
  preferredDegreeLevel: '',
  preferredField: '',
  preferredIntake: '',
  budget: '',
  assistanceRequired: [],
  message: '',
  consent: false,
};

const COUNTRY_NAME_TO_OPTION = {
  'United Kingdom': 'UK',
  uk: 'UK',
  'united-kingdom': 'UK',
  Canada: 'Canada',
  canada: 'Canada',
  Australia: 'Australia',
  australia: 'Australia',
  Germany: 'Germany',
  germany: 'Germany',
  'United States': 'USA',
  usa: 'USA',
  'united-states': 'USA',
  Italy: 'Italy',
  italy: 'Italy',
  France: 'France',
  france: 'France',
  Netherlands: 'Netherlands',
  netherlands: 'Netherlands',
};

/**
 * Optionally pre-populates destination / degree / field when navigated via ?country=, ?university=, or ?program=.
 */
export function resolveConsultationPrefill(searchParams) {
  const prefill = {
    preferredDestinations: [],
    preferredDegreeLevel: '',
    preferredField: '',
    contextNotes: [],
  };

  if (!searchParams) return prefill;

  const countryParam = searchParams.get('country');
  const universityParam = searchParams.get('university');
  const programParam = searchParams.get('program');

  if (countryParam) {
    const matchedCountry = COUNTRIES_DATA.find(
      (c) =>
        c.slug === countryParam.toLowerCase() ||
        c.name.toLowerCase() === countryParam.toLowerCase()
    );
    const optionLabel =
      COUNTRY_NAME_TO_OPTION[matchedCountry?.name || countryParam.toLowerCase()];
    if (optionLabel && CONSULTATION_OPTIONS.destinations.includes(optionLabel)) {
      prefill.preferredDestinations = [optionLabel];
      prefill.contextNotes.push(`Destination: ${matchedCountry?.name || optionLabel}`);
    }
  }

  if (universityParam) {
    const matchedUni = UNIVERSITIES_DATA.find((u) => u.slug === universityParam);
    if (matchedUni) {
      const optionLabel = COUNTRY_NAME_TO_OPTION[matchedUni.country];
      if (optionLabel && !prefill.preferredDestinations.includes(optionLabel)) {
        prefill.preferredDestinations = [...prefill.preferredDestinations, optionLabel];
      }
      prefill.contextNotes.push(`University: ${matchedUni.name}`);
    }
  }

  if (programParam) {
    const matchedProgram = PROGRAMS_DATA.find((p) => p.slug === programParam);
    if (matchedProgram) {
      const optionLabel = COUNTRY_NAME_TO_OPTION[matchedProgram.country];
      if (optionLabel && !prefill.preferredDestinations.includes(optionLabel)) {
        prefill.preferredDestinations = [...prefill.preferredDestinations, optionLabel];
      }
      if (
        CONSULTATION_OPTIONS.preferredDegreeLevels.includes(
          matchedProgram.degreeLevel
        )
      ) {
        prefill.preferredDegreeLevel = matchedProgram.degreeLevel;
      }
      if (CONSULTATION_OPTIONS.preferredFields.includes(matchedProgram.field)) {
        prefill.preferredField = matchedProgram.field;
      }
      prefill.contextNotes.push(`Program: ${matchedProgram.name}`);
    }
  }

  return prefill;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateConsultationForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  }

  if (!values.educationLevel) {
    errors.educationLevel = 'Please select your highest education level.';
  }

  if (!values.degree.trim()) {
    errors.degree = 'Please enter your current or completed degree.';
  }

  if (!values.fieldOfStudy.trim()) {
    errors.fieldOfStudy = 'Please enter your field of study.';
  }

  if (!values.preferredDestinations || values.preferredDestinations.length === 0) {
    errors.preferredDestinations = 'Please select at least one destination.';
  }

  if (!values.preferredDegreeLevel) {
    errors.preferredDegreeLevel = 'Please select your preferred degree level.';
  }

  if (!values.preferredField) {
    errors.preferredField = 'Please select your preferred field of study.';
  }

  if (!values.consent) {
    errors.consent = 'Please accept the confirmation before submitting.';
  }

  return errors;
}

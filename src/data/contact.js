export const CONTACT_INFO_PLACEHOLDERS = [
  {
    id: 'office',
    iconName: 'MapPin',
    label: 'Office',
    value: 'Office address will be added here.',
  },
  {
    id: 'phone',
    iconName: 'Phone',
    label: 'Phone',
    value: 'Phone number will be added here.',
  },
  {
    id: 'email',
    iconName: 'Mail',
    label: 'Email',
    value: 'Email address will be added here.',
  },
  {
    id: 'hours',
    iconName: 'Clock',
    label: 'Office Hours',
    value: 'Office hours will be added here.',
  },
];

export const CONTACT_DESTINATIONS = [
  'UK',
  'Canada',
  'Australia',
  'Germany',
  'USA',
  'Italy',
  'France',
  'Netherlands',
  'Other',
];

export const CONTACT_QUICK_LINKS = [
  {
    id: 'quick-countries',
    title: 'Study Destinations',
    description: 'Explore countries and study opportunities.',
    to: '/countries',
  },
  {
    id: 'quick-universities',
    title: 'Universities & Programs',
    description: 'Find universities and programs that match your goals.',
    to: '/universities',
  },
  {
    id: 'quick-scholarships',
    title: 'Scholarships',
    description: 'Explore scholarship and funding opportunities.',
    to: '/scholarships',
  },
];

export const INITIAL_CONTACT_FORM = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  destination: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your name.';
  }

  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  }

  return errors;
}

// Centralized constants and data for better organization

export const SITE_CONFIG = {
  name: 'Rehan Sheak',
  title: 'Rehan Sheak | Precision in Motion',
  description: 'Aspiring physician, researcher, and innovator — driven by translating rigorous science into real-world medical impact.',
  email: 'sheak.rehan02@gmail.com',
  phone: '469-268-6363',
  location: 'Frisco, Texas',
} as const;

// Simplified navigation matching Unseen.co style
export const NAVIGATION_ITEMS = [
  { id: 'index', label: 'Index', href: '#hero' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const IDENTITY_WORDS = [
  { text: 'Aspiring Physician.', delay: 0 },
  { text: 'Biomedical Researcher.', delay: 0.2 },
  { text: 'Technologist.', delay: 0.4 },
  { text: 'Creative Builder.', delay: 0.6 },
] as const;


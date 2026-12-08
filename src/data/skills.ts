export type SkillIconKey =
  | 'trending'
  | 'handshake'
  | 'fileSpreadsheet'
  | 'megaphone'
  | 'briefcase'
  | 'code'
  | 'sparkles';

export interface SkillGroup {
  id: string;
  category: string;
  icon: SkillIconKey;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'bd',
    category: 'Business Development',
    icon: 'trending',
    skills: [
      'Lead Prospecting',
      'Client Acquisition',
      'Service Promotion',
      'Business Opportunity Identification',
    ],
  },
  {
    id: 'cr',
    category: 'Client Relations',
    icon: 'handshake',
    skills: [
      'Client Communication',
      'Relationship Management',
      'Requirement Gathering',
      'Client Follow-ups',
    ],
  },
  {
    id: 'ss',
    category: 'Sales Support',
    icon: 'fileSpreadsheet',
    skills: [
      'Quotation Preparation',
      'Proposal Preparation',
      'Service Presentation',
      'Sales Coordination',
    ],
  },
  {
    id: 'mb',
    category: 'Marketing & Branding',
    icon: 'megaphone',
    skills: [
      'Digital Marketing',
      'Social Media Management',
      'Content Planning',
      'Promotional Campaigns',
    ],
  },
  {
    id: 'bt',
    category: 'Business Tools',
    icon: 'briefcase',
    skills: [
      'Microsoft Word',
      'Microsoft Excel',
      'Microsoft PowerPoint',
      'Email Communication',
      'Documentation Management',
    ],
  },
  {
    id: 'dt',
    category: 'Digital & Technical Knowledge',
    icon: 'code',
    skills: [
      'Website Development',
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Figma',
    ],
  },
  {
    id: 'ai',
    category: 'AI & Productivity',
    icon: 'sparkles',
    skills: [
      'Generative AI Tools',
      'Prompt Engineering',
      'AI-Assisted Content Creation',
    ],
  },
];

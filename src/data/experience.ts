export interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  location: string;
  duration: string;
  focusLabel: string;
  responsibilities: string[];
}

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'aditya-skill-gate',
    position: 'Web Developer',
    company: 'Aditya Skill Gate IT Solution',
    location: 'Sankarankovil, Tamil Nadu, India',
    duration: 'July 2025 – April 2026',
    focusLabel: 'Client Acquisition · Proposal Support · Digital Delivery',
    responsibilities: [
      'Identified and approached potential clients to introduce website development and digital services.',
      "Promoted digital solutions by explaining service offerings and understanding prospective clients' business requirements.",
      'Participated in client meetings and discussions to gather requirements and understand project expectations.',
      'Assisted in preparing quotations and proposals based on client requirements and project scope.',
      'Maintained client communication, provided project updates and supported timely follow-ups.',
      'Coordinated project activities to ensure client requirements were communicated effectively.',
      'Supported website development, digital content management and promotional activities.',
    ],
  },
];

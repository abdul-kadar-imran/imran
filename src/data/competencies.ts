export interface CompetencyGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const COMPETENCIES: CompetencyGroup[] = [
  {
    id: 'business-development',
    title: 'Business Development',
    subtitle: 'Prospecting & Growth',
    items: [
      'Business Development & Client Engagement',
      'Lead Prospecting & Opportunity Identification',
      'Business Development Support',
      'Client Acquisition Support',
    ],
  },
  {
    id: 'client-relations',
    title: 'Client Relations',
    subtitle: 'Communication & Trust',
    items: [
      'Client Relationship Management',
      'Client Communication & Follow-ups',
      'Customer Relationship Support',
      'Client Meetings & Requirement Gathering',
    ],
  },
  {
    id: 'sales-support',
    title: 'Sales Support',
    subtitle: 'Proposals & Presentation',
    items: [
      'Quotation & Proposal Preparation',
      'Service Promotion & Presentation',
      'Sales Coordination',
    ],
  },
  {
    id: 'business-operations',
    title: 'Business Operations',
    subtitle: 'Delivery & Structure',
    items: [
      'Project Coordination',
      'Documentation & Reporting',
      'Problem Solving & Time Management',
    ],
  },
];

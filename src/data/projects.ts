export interface ProjectModule {
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  keyModules: ProjectModule[];
  liveUrl: string;
  imageSrc: string;
  imageAlt: string;
  categoryLabel: string;
}

export const PERSONAL_PROJECTS: ProjectItem[] = [
  {
    id: 'omniflow-enterprise',
    number: '01',
    name: 'OmniFlow Enterprise',
    keyModules: [
      {
        title: 'Dashboard',
        detail: 'Central overview of workflow activity.',
      },
      {
        title: 'Request Management',
        detail: 'Organise and manage operational requests.',
      },
      {
        title: 'Workflow Builder',
        detail: 'Configure and manage workflows.',
      },
      {
        title: 'Audit Log',
        detail: 'Review recorded activity and changes.',
      },
      {
        title: 'Reports',
        detail:
          'Present operational information through reports and visualisations.',
      },
    ],
    liveUrl: 'https://work-flow-mu-two.vercel.app/',
    imageSrc:
      '/src/assets/images/project_omniflow_enterprise_1796756698258.jpg',
    imageAlt: 'OmniFlow Enterprise workflow platform interface preview',
    categoryLabel: 'Personal Project',
  },
  {
    id: 'enterprise-supply-chain-management',
    number: '02',
    name: 'Enterprise Supply Chain Management',
    keyModules: [
      {
        title: 'Dashboard',
        detail: 'Centralised operational overview.',
      },
      {
        title: 'Inventory Management',
        detail: 'Dedicated inventory management workspace.',
      },
      {
        title: 'Order Management',
        detail: 'Organise and manage orders.',
      },
      {
        title: 'Analytics',
        detail:
          'Visualise operational information through charts and reports.',
      },
      {
        title: 'Role-Based Views',
        detail: 'Separate director and co-director experiences.',
      },
    ],
    liveUrl: 'https://scm-nexus.vercel.app/',
    imageSrc:
      '/src/assets/images/project_supply_chain_management_1796756696532.jpg',
    imageAlt:
      'Enterprise Supply Chain Management platform interface preview',
    categoryLabel: 'Personal Project',
  },
];

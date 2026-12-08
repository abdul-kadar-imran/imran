export interface LanguageProficiency {
  language: string;
  level: string;
}

export interface ProfileData {
  brandName: string;
  monogram: string;
  fullName: string;
  title: string;
  descriptor: string;
  heroEyebrow: string;
  tagline: string;
  supportingMessage: string;
  heroDescription: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappUrl: string;
  email: string;
  emailHref: string;
  linkedinUrl: string;
  location: string;
  locationMapUrl: string;
  resumeAssetPath: string;
  isResumeAvailable: boolean;
  languages: LanguageProficiency[];
  openToOpportunitiesNote: string;
}

export const PROFILE: ProfileData = {
  brandName: 'IMRAN',
  monogram: 'AI',
  fullName: 'A. Abdul Kadar Imran',
  title: 'Business Development Executive | Client Relations',
  descriptor: 'Business Development | Client Relations | Digital Solutions',
  heroEyebrow: 'Business Development · Client Relations · Digital Solutions',
  tagline: 'Building Meaningful Business Relationships.',
  supportingMessage:
    'Understanding business needs. Connecting people with digital solutions. Creating opportunities for growth.',
  heroDescription:
    'Client-focused professional combining business development experience, relationship management and technical knowledge to connect business requirements with practical digital solutions.',
  aboutHeading: 'A Business Mindset Backed by Technical Knowledge.',
  aboutParagraphs: [
    'I am a Computer Science and Engineering graduate with practical experience in lead prospecting, client communication, service promotion and digital solution coordination.',
    'My background combines technical understanding with business-facing responsibilities. I enjoy understanding client requirements, presenting suitable digital solutions and maintaining professional relationships throughout project discussions and coordination.',
    'I aim to contribute to business growth through effective communication, organised coordination and a practical understanding of technology.',
  ],
  phoneDisplay: '+971 54 549 0918',
  phoneHref: 'tel:+971545490918',
  whatsappNumber: '971545490918',
  whatsappUrl: 'https://wa.me/971545490918',
  email: 'abdulkadarimran@gmail.com',
  emailHref: 'mailto:abdulkadarimran@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/abdulkadarimran/',
  location: 'Abu Dhabi, UAE',
  locationMapUrl:
    'https://www.google.com/maps/search/?api=1&query=Abu+Dhabi,+UAE',
  resumeAssetPath: '/assets/resume/A_Abdul_Kadar_Imran_Resume.pdf',
  isResumeAvailable: false,
  languages: [
    { language: 'Tamil', level: 'Native' },
    { language: 'English', level: 'Proficiency' },
  ],
  openToOpportunitiesNote:
    'Open to professional opportunities in business development, client relations, IT sales and digital solutions.',
};

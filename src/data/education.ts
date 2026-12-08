export interface EducationItem {
  id: string;
  degree: string;
  specialisation: string;
  institution: string;
  duration: string;
  cgpa: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-cse-iot',
    degree: 'Bachelor of Technology (B.Tech)',
    specialisation: 'Computer Science and Engineering (Internet of Things)',
    institution: 'B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai',
    duration: '2021–2025',
    cgpa: '7.17',
  },
];

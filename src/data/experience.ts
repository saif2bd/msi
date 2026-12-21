export interface TeachingAppointment {
  role: string;
  course: string;
  institution: string;
  period: string;
  supervisor: string;
  responsibilities: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  category: 'Education' | 'Teaching' | 'Award' | 'Research';
  detail: string;
}

export interface AwardItem {
  title: string;
  issuer: string;
  date: string;
  detail: string;
}

export interface CommunityItem {
  role: string;
  organization: string;
  date: string;
}

export interface ProfessionalDevelopmentItem {
  title: string;
  provider: string;
  status: string;
}

export const TEACHING_APPOINTMENTS: TeachingAppointment[] = [
  {
    role: 'Teaching Assistant',
    course: 'Database Management Systems (CCC2133)',
    institution: 'School of Computing and Informatics, AIU',
    period: 'Oct 2026–Present (through 5 Feb 2027)',
    supervisor: 'Assoc. Prof. Radi Mohammed Abdallatif Abdallatif',
    responsibilities:
      'Support two lab sections, SQL/MySQL exercises, software installation and troubleshooting, laboratory resources, and academic documentation under faculty supervision (six hours weekly).',
  },
  {
    role: 'Teaching Assistant',
    course: 'Cyber Ethics (CCC1313)',
    institution: 'Albukhary International University',
    period: 'Aug–Sep 2026',
    supervisor: 'Dr. Qudratullah Omerkhel',
    responsibilities:
      'Supported tutorial activities, course tasks, technical assistance, and student progress monitoring under lecturer supervision.',
  },
];

export const EDUCATION = {
  degree: 'Bachelor in Computer Science (Honours)',
  institution: 'Albukhary International University (AIU)',
  location: 'Alor Setar, Kedah, Malaysia',
  period: 'Oct 2024–Sep 2027 (expected)',
  standing: 'Final academic semester (7/7)',
  cgpa: '3.92 / 4.00 (documented October 2026); semester GPA 4.00 / 4.00',
  scholarship: 'Albukhary Foundation Scholarship (awarded October 2023)',
  coursework: [
    'Cloud Computing',
    'Information Visualization',
    'Internet of Things (IoT)',
    'Database Management Systems',
    'Cryptography Essential',
    'Vulnerability Assessment and Penetration Testing',
  ],
  courseworkNote: 'Project 1 grade: A+',
};

export const AWARDS: AwardItem[] = [
  {
    title: 'Second Prize — Best Paper & Presenter Award (Academic Category)',
    issuer: 'ISBCE 2026, Albukhary International University',
    date: '15 October 2026',
    detail:
      'Recognized for co-authored research on a context-aware, leakage-safe framework for responsible AI in microfinance crowdfunding (supervisor: Dr. Nor Haniza Mohd Khir).',
  },
  {
    title: "Dean's List — Five Consecutive Semesters",
    issuer: 'School of Computing and Informatics, AIU',
    date: 'August 2026',
    detail: 'Recognized for sustained academic performance across five consecutive semesters.',
  },
  {
    title: 'Albukhary Foundation Scholarship',
    issuer: 'Albukhary Foundation',
    date: 'October 2023',
    detail: 'Full scholarship supporting undergraduate Computer Science studies at AIU.',
  },
];

export const COMPACT_TIMELINE: TimelineItem[] = [
  {
    period: 'Oct 2026–Present',
    title: 'Teaching Assistant — Database Management Systems (CCC2133)',
    organization: 'School of Computing and Informatics, AIU',
    category: 'Teaching',
    detail: 'Two lab sections, SQL/MySQL exercises, troubleshooting, and lab documentation (6 hrs/week).',
  },
  {
    period: 'Oct 2026',
    title: 'Second Prize — Best Paper & Presenter Award',
    organization: 'ISBCE 2026, AIU Malaysia',
    category: 'Award',
    detail: 'Academic category recognition for responsible AI social-finance framework.',
  },
  {
    period: 'Aug–Sep 2026',
    title: 'Teaching Assistant — Cyber Ethics (CCC1313)',
    organization: 'Albukhary International University',
    category: 'Teaching',
    detail: 'Tutorial support, technical assistance, and student progress tracking.',
  },
  {
    period: 'Jul–Aug 2026',
    title: 'Two Peer-Reviewed Journal Publications',
    organization: 'Life (MDPI) & Diagnostics (MDPI)',
    category: 'Research',
    detail: 'Fourth author (respiratory audio) and second author (breast cancer ER-IHC segmentation).',
  },
  {
    period: 'Oct 2024–Sep 2027',
    title: 'Bachelor in Computer Science (Honours)',
    organization: 'Albukhary International University',
    category: 'Education',
    detail: 'Expected Sep 2027 · Final semester (7/7) · Documented CGPA 3.92 / 4.00.',
  },
];

export const PROFESSIONAL_DEVELOPMENT: ProfessionalDevelopmentItem[] = [
  {
    title: 'AI / ML / LLM Training Program',
    provider: 'Phitron',
    status: 'In progress (not claimed as completed)',
  },
  {
    title: 'IBM Data Science Professional Certificate',
    provider: 'Coursera',
    status: 'In progress (not claimed as completed)',
  },
];

export const COMMUNITY_ENGAGEMENT: CommunityItem[] = [
  {
    role: 'Flood-aid relief volunteer',
    organization: 'Malaysian Red Crescent Society, Kedah',
    date: '23 Oct 2025',
  },
  {
    role: 'Event volunteer',
    organization: '22nd International Mathematics and Science Olympiad, AIU',
    date: '5–9 Oct 2025',
  },
  {
    role: 'Facilitator',
    organization: 'STEM National Level Carnival 2024, Ministry of Education Malaysia / AIU',
    date: '25–28 Oct 2024',
  },
  {
    role: 'Facilitator',
    organization: 'Matriculation English Immersion Program, AIU Language Centre / Kolej Matrikulasi Perlis',
    date: '23–25 Aug 2024',
  },
];

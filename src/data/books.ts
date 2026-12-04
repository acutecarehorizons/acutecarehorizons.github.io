export interface Book {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  coverImage: string;
  targetAudience: 'nurse-practitioners' | 'physician-assistants' | 'both';
  amazonUrl?: string;
  amazonUrlDead?: string;
  googlePlayUrl?: string;
  payHipUrl?: string;
  appleUrl?: string;
  features: string[];
  tags?: string[];
  edition: string;
  kindleUnlimited?: boolean;
}

export const books: Book[] = [
  {
    id: 'np-guide-2026',
    title: 'Nurse Practitioner Practice Guide',
    subtitle: 'For Emergency Departments, Urgent Care Centers, and Family Practices',
    description: 'The Nurse Practitioner Practice Guide, Seventh Edition, is a practical clinical reference designed for nurse practitioners working in emergency departments, urgent care centers, and family practices. \r\n\r\nThis comprehensive guide covers the evaluation and management of acute and commonly encountered medical conditions, including clinical assessment, differential diagnosis, diagnostic testing, and treatment considerations. \r\n\r\n Organized for convenient reference, the book provides clinically relevant information to support patient evaluation, treatment planning, and evidence-informed decision-making across a broad range of medical presentations. \r\n\r\nThe Seventh Edition offers an updated resource for practicing nurse practitioners and students preparing for clinical practice. It is intended to complement current clinical guidelines, institutional protocols, and professional judgment.',
    coverImage: '/images/np-pg_small.jpg?ver=2026-11',
    targetAudience: 'nurse-practitioners',
    amazonUrl: 'https://www.amazon.com/Nurse-Practitioner-Practice-Guide/dp/B0HP47GPQK',
    googlePlayUrl: 'https://play.google.com/store/books/details/Donald_C_Correll_M_D_The_Nurse_Practitioner_Practi?id=INcjEgAAQBAJ&hl=en_US',
    payHipUrl: 'https://payhip.com/b/TP4ym',
    features: [
      'Bulleted outline format',
      'Evidence-based information',
      'Up-to-date clinical guidelines',
      'Quick reference guide',
      'Differential diagnosis guidance'
      ],
    edition: '7th Edition',
    tags: ['eBook', 'Paper']
  },
  {
    id: 'pa-protocols-2026',
    title: 'Physician Assistant Acute Care Protocols',
    subtitle: 'For Emergency Departments, Urgent Care Centers, and Family Practices',
    description: 'Physician Assistant Acute Care Protocols, Seventh Edition, is a practical clinical reference designed for physician assistants working in emergency departments, urgent care centers, and family practices.\r\n\r\nThis comprehensive guide provides model protocols for the evaluation and management of acute and commonly encountered medical conditions, including clinical assessment, differential diagnosis, diagnostic testing, treatment considerations, medications, and physician consultation criteria.\r\n\r\nOrganized for convenient reference, the book provides clinically relevant information to support patient evaluation, treatment planning, and evidence-informed decision-making across a broad range of medical presentations.\r\n\r\nThe Seventh Edition offers an updated resource for practicing physician assistants and students preparing for clinical practice. It is intended to complement current clinical guidelines, institutional protocols, applicable supervisory or collaborative arrangements, and professional judgment.\r\n\r\n',
    coverImage: '/images/pa-protocols.jpg?ver=2026-101',
    targetAudience: 'physician-assistants',
    amazonUrl: 'https://www.amazon.com/Physician-Assistant-Acute-Care-Protocols/dp/B0HP3DY4YY',
    googlePlayUrl: 'https://play.google.com/store/books/details/Donald_C_Correll_M_D_Physician_Assistant_Acute_Car?id=r9kjEgAAQBAJ&hl=en_US',
    payHipUrl: 'https://payhip.com/b/zmZH4',
    features: [
      'Bulleted outline format',
      'Evidence-based information',
      'Up-to-date clinical guidelines',
      'Quick reference guide',
      'Differential diagnosis guidance'
    ],
    edition: '7th Edition',
    tags: ['eBook', 'Paper']
  },
  {
    id: 'np-sc-2026',
    title: 'Nurse Practitioner Student Acute Care Companion',
    subtitle: 'Assesment to Intervention',
    description: 'The Nurse Practitioner Student Acute Care Companion: Assessment to Intervention is a comprehensive clinical study and reference guide designed for Nurse Practitioner students preparing for clinical rotations and professional practice.\r\n\r\nFeaturing more than 275 concise topics and clinical guides, this companion covers cardiovascular and respiratory emergencies, infectious diseases, pediatrics, trauma, dermatology, medication management, and other common acute care presentations.\r\n\r\nDesigned for emergency departments, urgent care centers, and family practices, the book provides practical information to support clinical assessment, diagnostic reasoning, and patient management.\r\n\r\nBuilt-in flashcards reinforce key concepts and provide convenient review throughout the learning process.\r\n\r\nWritten by Donald C. Correll, M.D., a physician with more than 35 years of experience in emergency and acute care medicine, this companion bridges classroom learning and supervised clinical practice.',
    coverImage: '/images/np-sc.jpg?ver=2026-11',
    targetAudience: 'nurse-practitioners',
    amazonUrl: 'https://www.amazon.com/Nurse-Practitioner-Student-Acute-Companion/dp/B0HSKJR7WF',
    googlePlayUrl: 'https://play.google.com/store/books/details?pcampaignid=books_read_action&id=NacrEgAAQBAJ',
    payHipUrl: 'https://payhip.com/b/pmOG4',
    features: [
      'Over 275 concise acute care topics and protocols',
      'Practical guidance for clinical assessment and treatment',
      'Built-in flashcards to reinforce important concepts',
      'Designed for emergency department experiences, urgent care training, and primary care practice',
      'Convenient reference for clinical rotations and continued study'
    ],
    edition: 'Student Edition',
    tags: ['eBook', 'Paper']
  },
  {
    id: 'pa-sc-2026',
    title: 'Physician Assistant Student Acute Care Companion',
    subtitle: 'Assesment to Intervention',
    description: 'The Physician Assistant Student Acute Care Companion: Assessment to Intervention is a comprehensive clinical study and reference guide designed for Physician Assistant students preparing for clinical rotations and professional practice.\r\n\r\nFeaturing more than 275 concise topics and clinical guides, this companion covers cardiovascular and respiratory emergencies, infectious diseases, pediatrics, trauma, dermatology, medication management, and other common acute care presentations.\r\n\r\nDesigned for emergency departments, urgent care centers, and family practices, the book provides practical information to support clinical assessment, diagnostic reasoning, and patient management.\r\n\r\nBuilt-in flashcards reinforce key concepts and provide convenient review throughout the learning process.\r\n\r\nWritten by Donald C. Correll, M.D., a physician with 35 years of experience in emergency and acute care medicine, this companion bridges classroom learning and supervised clinical practice.',
    coverImage: '/images/pa-sc.jpg?ver=2026-11',
    targetAudience: 'physician-assistants',
    amazonUrl: 'https://www.amazon.com/Physician-Assistant-Student-Acute-Companion/dp/B0HSKCV33Y',
    googlePlayUrl: 'https://play.google.com/store/books/details?pcampaignid=books_read_action&id=UaQrEgAAQBAJ',
    payHipUrl: 'https://payhip.com/b/2yqvk',
    features: [
      'Over 275 concise acute care topics and protocols',
      'Practical guidance for clinical assessment and treatment',
      'Built-in flashcards to reinforce important concepts',
      'Designed for emergency department experiences, urgent care training, and primary care practice',
      'Convenient reference for clinical rotations and continued study'
    ],
    edition: 'Student Edition',
    tags: ['eBook', 'Paper']
  },
];

export const testimonials = [
  "I have used it several times in the last few months and continue to use it, particularly if I came across a subject that I hadn't done in a while to jog my memory for what to order.",
  "It gets you in and out quick.",
  "I bought it for the discharge criteria. I wanted to make sure that I was not missing anything.",
  "I like the bulleted format and readable font.",
  "After receiving this book, I have found it to be an important \"go-to\" text for day-to-day practice in the emergency department.",
  "Well-organized and easy to follow, the book helps direct diagnosis, treatment and details criteria for either admission/discharge or further consultation.",
  "I find the book to be helpful in practice. It provides foundational information that serves as a guide and it has been a valuable resource for me.",
  "I found this book to be well written, easy to follow and a great resource. I keep it near my desk at work and use it often. The author incorporates evidence based information and up to date clinical guidelines. A wonderful resource especially for the recent graduate!",
  "I am using the practice guide daily and very much appreciate how valuable it is."
]; 
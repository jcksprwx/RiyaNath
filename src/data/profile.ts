export interface Qualification {
  number: string;
  degree: string;
  fullTitle: string;
  discipline: string;
}

export interface ProfileCategory {
  number: string;
  title: string;
  description: string;
}

export interface AddressInfo {
  label: string;
  lines: string[];
  mapsQuery: string;
}

export const PROFILE = {
  fullName: 'Riya Nath',
  monogram: 'RN',
  title: 'Advocate',
  website: 'riyanath.pages.dev',
  email: 'itsmehriya@gmail.com',
  emailHref: 'mailto:itsmehriya@gmail.com',
  phoneDisplay: '+91 9854077859',
  phoneHref: 'tel:+919854077859',
  whatsappHref: 'https://wa.me/919854077859',
  // Place Riya Nath's photograph at public/assets/riya-nath.jpg to display it automatically.
  portraitPath: 'assets/riya-nath.jpg',
  portraitAlt: 'Antique gold Scales of Justice and leather-bound law volumes representing Riya Nath, Advocate',
  aboutImagePath: 'assets/riya-nath-about.jpg',
  aboutImageAlt: 'Handcrafted walnut and brass gavel with fountain pen and open law book on obsidian marble',
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'qualifications', label: 'Qualifications' },
  { id: 'professional-profile', label: 'Professional Profile' },
  { id: 'contact', label: 'Contact' },
] as const;

export const HERO_CONTENT = {
  eyebrow: 'Advocate — Assam, India',
  heading: 'Justice begins with understanding.',
  supportingText:
    'I am Riya Nath, Advocate. With an academic foundation spanning commerce, law and education, I value knowledge, integrity and a thoughtful approach to professional service.',
  primaryCta: 'Explore My Profile',
  secondaryCta: 'Contact Me',
} as const;

export const ABOUT_CONTENT = {
  eyebrow: 'Biography & Foundation',
  heading: 'About Riya Nath',
  paragraphs: [
    'Riya Nath is an Advocate with an interdisciplinary academic background in commerce, law and education. Her educational journey reflects a commitment to learning across multiple disciplines and building a broad foundation of knowledge.',
    'She has been working at Barpeta High Court for the last two years. This portfolio presents her academic qualifications, professional profile and contact information.',
  ],
  highlights: [
    { label: 'Practice', value: 'Barpeta High Court (2 Years)' },
    { label: 'Disciplines', value: 'Commerce, Law & Education' },
    { label: 'Based In', value: 'Assam, India' },
  ],
} as const;

export const QUALIFICATIONS: Qualification[] = [
  {
    number: '01',
    degree: 'B.Com',
    fullTitle: 'Bachelor of Commerce',
    discipline: 'Commerce & Financial Foundations',
  },
  {
    number: '02',
    degree: 'M.Com',
    fullTitle: 'Master of Commerce',
    discipline: 'Advanced Commercial Studies',
  },
  {
    number: '03',
    degree: 'LL.B',
    fullTitle: 'Bachelor of Laws',
    discipline: 'Legal Studies & Jurisprudence',
  },
  {
    number: '04',
    degree: 'D.El.Ed',
    fullTitle: 'Diploma in Elementary Education',
    discipline: 'Pedagogy & Educational Practice',
  },
];

export const PROFESSIONAL_PROFILE_CONTENT = {
  eyebrow: 'Approach & Areas of Engagement',
  heading: 'Professional Profile',
  description:
    'A thoughtful and knowledge-driven approach to professional responsibilities, with an emphasis on diligence, integrity and clear communication.',
  note: 'General portfolio overview — reach out directly for professional enquiries.',
  categories: [
    {
      number: '01',
      title: 'Legal Consultation',
      description:
        'Attentive initial discussions focused on understanding context, clarifying questions, and outlining structured next steps.',
    },
    {
      number: '02',
      title: 'Legal Research',
      description:
        'Careful examination of statutory provisions, precedents, and relevant background materials to support informed analysis.',
    },
    {
      number: '03',
      title: 'Documentation',
      description:
        'Methodical drafting, review, and organization of formal records, correspondence, and supporting papers with precision.',
    },
    {
      number: '04',
      title: 'Case Preparation',
      description:
        'Systematic compilation of facts, timelines, and reference materials to ensure thorough readiness and clarity.',
    },
    {
      number: '05',
      title: 'Professional Enquiries',
      description:
        'Direct, respectful communication for scheduling discussions, coordinating correspondence, and addressing general enquiries.',
    },
  ] as ProfileCategory[],
} as const;

export const ADDRESSES: AddressInfo[] = [
  {
    label: 'Home Town',
    lines: ['Simlaguri, Ward No. 10,', 'Barpeta Road, Assam – 781315, India.'],
    mapsQuery:
      'https://www.google.com/maps/search/?api=1&query=Simlaguri+Ward+No+10+Barpeta+Road+Assam+781315+India',
  },
  {
    label: 'Current Address',
    lines: ['Mairajhar Pathar,', 'Mairajhar, Baksa, Assam – 781315, India.'],
    mapsQuery:
      'https://www.google.com/maps/search/?api=1&query=Mairajhar+Pathar+Mairajhar+Baksa+Assam+781315+India',
  },
];

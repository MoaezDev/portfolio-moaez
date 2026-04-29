export interface Stat {
  label: string;
  value: string;
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  initials: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  resumeUrl: string;
  bio: string;
  about: string[];
  stats: Stat[];
}

export const PERSONAL: PersonalInfo = {
  name: 'Muhammad Moaez Ahmad',
  shortName: 'Moaez Ahmad',
  initials: 'MA',
  role: 'Software Engineer & Mobile Developer',
  tagline: 'I build clean, cross-platform mobile apps with Flutter, Firebase, and a touch of ML.',
  location: 'Lahore, Pakistan',
  email: 'muhammadmoaezahmad@gmail.com',
  phone: '+92 306 1702130',
  resumeUrl: '/Moaez_Ahmad_cv.pdf',
  bio: `I'm a recent Computer Science graduate from Government College University, Lahore.
  I love turning ideas into polished mobile experiences — from real-time pose-tracking
  fitness coaches to bite-sized quiz apps. I care about clean code, thoughtful UI,
  and shipping things that actually work.`,
  about: [
    `Recent Computer Science graduate (CGPA 3.14) with a strong grasp of object-oriented
    design, RESTful APIs, and UI/UX fundamentals.`,
    `Hands-on with Flutter, Firebase, and Google ML Kit. Comfortable across the stack —
    from Dart and JavaScript on the client to SQL and Python for data work.`,
    `Looking to join a collaborative team as an Associate Software Engineer where I can
    contribute clean, efficient code and grow through real-world problem solving.`,
  ],
  stats: [
    { label: 'Years coding', value: '4+' },
    { label: 'Projects shipped', value: '5+' },
    { label: 'Languages', value: '7' },
    { label: 'CGPA', value: '3.14' },
  ],
};

export const SOCIALS = {
  github: 'https://github.com/',
  linkedin: 'https://linkedin.com/',
  email: `mailto:${PERSONAL.email}`,
  phone: `tel:${PERSONAL.phone.replace(/\s/g, '')}`,
} as const;

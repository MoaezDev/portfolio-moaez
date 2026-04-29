export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  org: string;
  type: 'education' | 'project' | 'milestone';
  description: string;
}

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'graduation',
    date: '2025',
    title: 'BS in Computer Science',
    org: 'Government College University, Lahore',
    type: 'education',
    description:
      'Graduated with a CGPA of 3.14, focused on software engineering, mobile development, and applied ML.',
  },
  {
    id: 'fitness-coach',
    date: '2024 – 2025',
    title: 'Fitness Coach App',
    org: 'Final-year project',
    type: 'project',
    description:
      'Cross-platform Flutter app using Google ML Kit pose detection to track exercise form and rep counts in real time.',
  },
  {
    id: 'flutter-quiz',
    date: 'Apr — May 2024',
    title: 'Flutter Quiz App',
    org: 'Personal project',
    type: 'project',
    description:
      'Topic-based quiz app pulling questions from a public REST API, with instant scoring and clean UI.',
  },
  {
    id: 'hostel-finder',
    date: 'Oct — Dec 2023',
    title: 'Student Hostel Finder',
    org: 'Software Engineering coursework',
    type: 'project',
    description:
      'End-to-end SDLC artifacts — use case diagrams, sequence diagrams, and DFDs for a hostel-finding application.',
  },
  {
    id: 'hostel-mess',
    date: 'May — Jun 2023',
    title: 'Hostel Mess Management',
    org: 'Database coursework',
    type: 'project',
    description:
      'Designed an ERD and built a SQL Server backend automating student records, meal plans, inventory, and billing.',
  },
  {
    id: 'started-cs',
    date: '2021',
    title: 'Started BS Computer Science',
    org: 'GCU Lahore',
    type: 'milestone',
    description:
      'Began my undergraduate degree — first lines of Java, an unhealthy obsession with clean code soon followed.',
  },
];

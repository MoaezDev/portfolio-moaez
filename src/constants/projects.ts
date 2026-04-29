export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  stack: string[];
  highlights: string[];
  period?: string;
  repoUrl?: string;
  liveUrl?: string;
  accent: 'indigo' | 'emerald' | 'amber' | 'rose' | 'sky';
}

export const PROJECTS: Project[] = [
  {
    id: 'fitness-coach',
    title: 'Fitness Coach',
    summary: 'Cross-platform mobile app that coaches workouts using real-time pose detection.',
    description:
      'A Flutter mobile app that uses your phone camera and Google ML Kit to track body posture, count reps, and give live feedback on exercise form.',
    stack: ['Flutter', 'Firebase', 'ML Kit', 'Camera'],
    highlights: [
      'Real-time pose tracking with Google ML Kit',
      'Automatic rep counting and form feedback',
      'Firebase auth, cloud storage, and realtime DB',
      'Modular UI for plans, profile, and progress',
    ],
    period: '2024 – 2025',
    accent: 'indigo',
  },
  {
    id: 'flutter-quiz-app',
    title: 'Flutter Quiz App',
    summary: 'Topic-based quiz app with dynamic API-driven questions and live scoring.',
    description:
      'A Flutter quiz app that pulls questions from a public API, supports multiple topics, and gives instant feedback with score tracking.',
    stack: ['Flutter', 'Dart', 'REST API'],
    highlights: [
      'Dynamic question fetching from REST API',
      'Multiple topics with adjustable difficulty',
      'Immediate per-question feedback',
      'Final score summary and retake flow',
    ],
    period: 'Apr 2024 – May 2024',
    accent: 'emerald',
  },
  {
    id: 'hostel-mess-mgmt',
    title: 'Hostel Mess Management',
    summary: 'Database-driven system for managing meal plans, inventory, and student billing.',
    description:
      'Designed an ERD and built a SQL Server backend that automates hostel mess operations — student records, meal plans, inventory, and monthly billing.',
    stack: ['SQL Server', 'T-SQL', 'ERD'],
    highlights: [
      'End-to-end ERD for the domain',
      'Stored procedures for billing and inventory',
      'Normalized schema with referential integrity',
    ],
    period: 'May 2023 – Jun 2023',
    accent: 'amber',
  },
  {
    id: 'hostel-mgmt',
    title: 'Hostel Management System',
    summary: 'Desktop app for hostel admins with reporting and database connectivity.',
    description:
      'A C# Windows Forms application with ADO.NET database connectivity and Crystal Reports for advanced reporting on occupancy, payments, and rooms.',
    stack: ['C#', 'WinForms', 'ADO.NET', 'Crystal Reports'],
    highlights: [
      'WinForms UI for admins',
      'ADO.NET data access layer',
      'Crystal Reports for billing & occupancy',
    ],
    period: 'May 2023',
    accent: 'rose',
  },
  {
    id: 'hostel-finder',
    title: 'Student Hostel Finder',
    summary: 'Software-engineering coursework project covering full SDLC artifacts.',
    description:
      'Designed a hostel-finding app for students — captured requirements with use case diagrams, modeled flows with sequence and DFD diagrams, and documented the system end-to-end.',
    stack: ['UML', 'DFDs', 'Use Cases', 'SDLC'],
    highlights: [
      'Use case diagrams for functional requirements',
      'Sequence diagrams for system interactions',
      'Data flow diagrams across system layers',
    ],
    period: 'Oct 2023 – Dec 2023',
    accent: 'sky',
  },
];

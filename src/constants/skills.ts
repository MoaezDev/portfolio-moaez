export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    category: 'Languages',
    description: 'Comfortable across mobile, backend, and scripting languages.',
    items: ['Java', 'Python', 'C / C++', 'SQL', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    category: 'Mobile Development',
    description: 'Cross-platform mobile with strong UI and backend integration.',
    items: ['Flutter', 'Dart', 'React Native', 'Firebase', 'REST APIs', 'Google ML Kit'],
  },
  {
    category: 'Core Concepts',
    description: 'Fundamentals I bring to every codebase.',
    items: ['OOP', 'Data Structures', 'Algorithms', 'Clean Code', 'UI/UX Basics'],
  },
  {
    category: 'Tools & Frameworks',
    description: 'Day-to-day developer toolkit.',
    items: [
      'Git & GitHub',
      'VS Code',
      'Android Studio',
      'Visual Studio',
      'ADO.NET',
      'NumPy',
      'Matplotlib',
      'OpenCV',
      'MediaPipe',
    ],
  },
];

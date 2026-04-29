export interface NavLink {
  id: string;
  label: string;
  href: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Journey', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const SECTION_IDS: readonly string[] = NAV_LINKS.map((l) => l.id);

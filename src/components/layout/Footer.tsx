import { PERSONAL } from '@constants/personal';
import SocialLinks from '@components/ui/SocialLinks';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-20 border-t border-white/10 bg-night-950/40 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="flex flex-col gap-1">
          <span className="font-display text-base font-semibold text-white">
            {PERSONAL.shortName}
          </span>
          <p className="text-sm text-night-300">
            © {year} {PERSONAL.name}. Crafted with React, Tailwind & Framer Motion.
          </p>
        </div>
        <SocialLinks size="sm" />
      </div>
    </footer>
  );
};

export default Footer;

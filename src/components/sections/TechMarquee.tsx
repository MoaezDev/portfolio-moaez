import { motion } from 'framer-motion';
import {
  SiFlutter,
  SiFirebase,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiCplusplus,
  SiDart,
  SiTailwindcss,
  SiAndroid,
  SiGit,
  SiOpencv,
} from 'react-icons/si';
import type { IconType } from 'react-icons';
import { FaJava, FaDatabase, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { blurUp, fadeUp, stagger } from '@styles/animations';

interface TechItem {
  Icon: IconType;
  label: string;
  color: string;
}

const TECH: TechItem[] = [
  { Icon: SiFlutter, label: 'Flutter', color: 'text-[#02569B]' },
  { Icon: SiDart, label: 'Dart', color: 'text-[#0175C2]' },
  { Icon: SiFirebase, label: 'Firebase', color: 'text-[#FFCA28]' },
  { Icon: SiReact, label: 'React', color: 'text-[#61DAFB]' },
  { Icon: SiTypescript, label: 'TypeScript', color: 'text-[#3178C6]' },
  { Icon: SiJavascript, label: 'JavaScript', color: 'text-[#F7DF1E]' },
  { Icon: FaJava, label: 'Java', color: 'text-[#f89820]' },
  { Icon: SiPython, label: 'Python', color: 'text-[#3776AB]' },
  { Icon: SiCplusplus, label: 'C++', color: 'text-[#00599C]' },
  { Icon: FaDatabase, label: 'SQL', color: 'text-[#4479A1]' },
  { Icon: SiTailwindcss, label: 'Tailwind', color: 'text-[#06B6D4]' },
  { Icon: SiAndroid, label: 'Android', color: 'text-[#3DDC84]' },
  { Icon: SiOpencv, label: 'OpenCV', color: 'text-[#5C3EE8]' },
  { Icon: SiGit, label: 'Git', color: 'text-[#F05032]' },
  { Icon: FaHtml5, label: 'HTML5', color: 'text-[#E34F26]' },
  { Icon: FaCss3Alt, label: 'CSS3', color: 'text-[#1572B6]' },
];

const Row = ({ duplicate = false }: { duplicate?: boolean }) => (
  <ul aria-hidden={duplicate} className="flex shrink-0 items-center gap-10 px-5">
    {TECH.map(({ Icon, label, color }) => (
      <li key={`${duplicate ? 'dup' : 'main'}-${label}`} className="flex items-center gap-2.5">
        <Icon className={`h-6 w-6 shrink-0 ${color}`} />
        <span className="whitespace-nowrap text-sm font-medium text-night-200">{label}</span>
      </li>
    ))}
  </ul>
);

const TechMarquee = () => (
  <motion.section
    aria-label="Technologies"
    variants={stagger(0.12)}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.4 }}
    className="relative my-8 overflow-hidden border-y border-white/10 bg-white/[0.02] py-6 backdrop-blur"
  >
    <motion.span
      variants={fadeUp}
      className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-night-900/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-night-200 backdrop-blur-md"
    >
      Tech I work with
    </motion.span>

    <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-night-950 to-transparent" />
    <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-night-950 to-transparent" />

    <motion.div variants={blurUp} className="flex w-max animate-[marquee_38s_linear_infinite]">
      <Row />
      <Row duplicate />
    </motion.div>

    <style>{`
      @keyframes marquee {
        from { transform: translateX(0); }
        to   { transform: translateX(-50%); }
      }
    `}</style>
  </motion.section>
);

export default TechMarquee;

import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiExternalLink } from 'react-icons/fi';
import type { Project } from '@constants/projects';
import { cn } from '@utils/cn';
import { popIn, slideInLeft, slideInRight } from '@styles/animations';

const ACCENT_BG: Record<Project['accent'], string> = {
  indigo: 'from-brand-500/30 via-brand-500/10 to-transparent',
  emerald: 'from-emerald-500/30 via-emerald-500/10 to-transparent',
  amber: 'from-amber-500/30 via-amber-500/10 to-transparent',
  rose: 'from-rose-500/30 via-rose-500/10 to-transparent',
  sky: 'from-ice-500/30 via-ice-500/10 to-transparent',
};

const ACCENT_DOT: Record<Project['accent'], string> = {
  indigo: 'bg-brand-400 shadow-glow-brand',
  emerald: 'bg-emerald-400',
  amber: 'bg-amber-400',
  rose: 'bg-rose-400',
  sky: 'bg-ice-400 shadow-glow-cyan',
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const variant = index % 3 === 0 ? slideInLeft : index % 3 === 1 ? popIn : slideInRight;
  return (
    <motion.article
      variants={variant}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="card card-hover gradient-border group relative flex h-full flex-col overflow-hidden"
    >
    <div
      className={cn(
        'relative h-40 w-full overflow-hidden border-b border-white/[0.06] bg-gradient-to-br grid-bg',
        ACCENT_BG[project.accent],
      )}
    >
      <div className="absolute inset-0 flex items-center justify-between px-6">
        <span className="font-mono text-xs uppercase tracking-widest text-night-300">
          0{index + 1}
        </span>
        <span
          className={cn(
            'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white shadow-soft backdrop-blur-md transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110',
          )}
        >
          <FiArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="absolute bottom-3 left-6 flex items-center gap-2">
        <span className={cn('h-2 w-2 rounded-full', ACCENT_DOT[project.accent])} />
        <span className="text-xs font-medium uppercase tracking-wider text-night-200">
          {project.period}
        </span>
      </div>
    </div>

    <div className="flex flex-1 flex-col gap-4 p-6">
      <header className="flex flex-col gap-2">
        <h3 className="text-xl font-semibold text-white">{project.title}</h3>
        <p className="text-sm leading-relaxed text-night-200">{project.summary}</p>
      </header>

      <ul className="flex flex-1 flex-col gap-1.5 text-sm text-night-100">
        {project.highlights.slice(0, 3).map((h) => (
          <li key={h} className="flex items-start gap-2">
            <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-brand-400" />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1.5 pt-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-night-100 backdrop-blur"
          >
            {tech}
          </span>
        ))}
      </div>

      {(project.repoUrl || project.liveUrl) && (
        <div className="flex items-center gap-3 border-t border-white/[0.06] pt-4 text-sm">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-night-200 transition-colors hover:text-brand-300"
            >
              <FiGithub className="h-4 w-4" /> Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-night-200 transition-colors hover:text-brand-300"
            >
              <FiExternalLink className="h-4 w-4" /> Live
            </a>
          )}
        </div>
      )}
      </div>
    </motion.article>
  );
};

export default ProjectCard;

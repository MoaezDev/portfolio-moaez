import { motion } from 'framer-motion';
import SectionHeading from '@components/ui/SectionHeading';
import ProjectCard from '@components/ui/ProjectCard';
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@components/ui/Carousel';
import { PROJECTS } from '@constants/projects';
import { stagger } from '@styles/animations';

const Projects = () => (
  <section id="projects" className="section">
    <SectionHeading
      eyebrow="Selected work"
      title="Projects I've built"
      description="A mix of mobile apps, full-stack systems, and academic projects — each one taught me something new."
    />

    {/* Mobile: shadcn-style carousel */}
    <div className="mt-12 md:hidden">
      <Carousel
        opts={{ align: 'start', loop: false }}
        className="relative"
      >
        <CarouselContent>
          {PROJECTS.map((project, index) => (
            <CarouselItem key={project.id}>
              <ProjectCard project={project} index={index} />
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-6 flex items-center justify-between gap-4">
          <CarouselDots />
          <div className="flex items-center gap-2">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </div>
      </Carousel>
    </div>

    {/* Tablet & desktop: grid */}
    <motion.div
      variants={stagger(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="mt-12 hidden grid-cols-2 gap-6 md:grid lg:grid-cols-3"
    >
      {PROJECTS.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </motion.div>
  </section>
);

export default Projects;

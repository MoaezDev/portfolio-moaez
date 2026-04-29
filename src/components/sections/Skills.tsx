import { motion } from 'framer-motion';
import SectionHeading from '@components/ui/SectionHeading';
import SkillBadge from '@components/ui/SkillBadge';
import { SKILLS } from '@constants/skills';
import { fadeUp, stagger } from '@styles/animations';

const Skills = () => (
  <section id="skills" className="section">
    <SectionHeading
      eyebrow="Skills"
      title="Tools I reach for"
      description="The languages, frameworks, and concepts I work with day-to-day."
    />

    <motion.div
      variants={stagger(0.08)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
    >
      {SKILLS.map((group) => (
        <motion.div
          key={group.category}
          variants={fadeUp}
          className="card card-hover gradient-border flex flex-col gap-5 p-6"
        >
          <header className="flex flex-col gap-1">
            <h3 className="font-display text-xl font-semibold text-white">
              {group.category}
            </h3>
            <p className="text-sm text-night-300">{group.description}</p>
          </header>
          <motion.div
            variants={stagger(0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {group.items.map((item) => (
              <SkillBadge key={item} label={item} />
            ))}
          </motion.div>
        </motion.div>
      ))}
    </motion.div>
  </section>
);

export default Skills;

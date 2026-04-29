import { motion } from 'framer-motion';
import SectionHeading from '@components/ui/SectionHeading';
import AnimatedCounter from '@components/ui/AnimatedCounter';
import { PERSONAL } from '@constants/personal';
import { fadeUp, stagger } from '@styles/animations';

interface ParsedStat {
  number: number;
  suffix: string;
  decimals?: number;
}

/** Parse "4+", "3.14", "5+", "7" into number + suffix for the animated counter. */
const parseStat = (raw: string): ParsedStat => {
  const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { number: 0, suffix: raw };
  const number = parseFloat(match[1]);
  const suffix = match[2] ?? '';
  const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;
  return { number, suffix, decimals };
};

const About = () => (
  <section id="about" className="section">
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <SectionHeading
          eyebrow="About"
          title="A grad who loves shipping mobile apps."
          description="I studied CS at Government College University, Lahore — and spent most of it building things outside the syllabus."
        />
      </div>

      <motion.div
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-col gap-6 lg:col-span-7"
      >
        {PERSONAL.about.map((paragraph) => (
          <motion.p
            key={paragraph.slice(0, 30)}
            variants={fadeUp}
            className="text-pretty text-lg leading-relaxed text-night-100"
          >
            {paragraph}
          </motion.p>
        ))}

        <motion.dl variants={fadeUp} className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {PERSONAL.stats.map(({ label, value }) => {
            const { number, suffix, decimals } = parseStat(value);
            return (
              <div
                key={label}
                className="card card-hover gradient-border flex flex-col gap-1 px-5 py-4"
              >
                <dt className="text-xs font-medium uppercase tracking-wider text-night-300">
                  {label}
                </dt>
                <dd className="font-display text-2xl font-bold text-white">
                  <AnimatedCounter value={number} suffix={suffix} decimals={decimals} />
                </dd>
              </div>
            );
          })}
        </motion.dl>
      </motion.div>
    </div>
  </section>
);

export default About;

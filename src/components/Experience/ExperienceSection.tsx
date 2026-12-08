import { motion } from 'motion/react';
import { PERSONAL_PROJECTS } from '../../data/projects';
import { ExperienceTimeline } from './ExperienceTimeline';
import { ProjectCard } from './ProjectCard';

interface ExperienceSectionProps {
  reducedMotion: boolean;
}

export function ExperienceSection({ reducedMotion }: ExperienceSectionProps) {
  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div {...reveal} className="max-w-3xl">
          <p className="font-ui text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[var(--copper)] mb-3">
            My Journey
          </p>
          <h2
            id="experience-heading"
            className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.01em] heading-highlight text-balance"
          >
            Experience Meets Digital Thinking.
          </h2>
        </motion.div>

        <ExperienceTimeline />

        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold heading-highlight">
                Personal Projects
              </h3>
              <p className="font-body text-sm sm:text-[15px] text-[var(--text-secondary)] mt-1.5">
                Enterprise-grade operational platforms demonstrating workflow architecture, analytics, and structured user experiences.
              </p>
            </div>
            <span className="font-ui text-xs font-medium tracking-[0.14em] uppercase text-[var(--text-secondary)] whitespace-nowrap">
              02 Selected Works
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PERSONAL_PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

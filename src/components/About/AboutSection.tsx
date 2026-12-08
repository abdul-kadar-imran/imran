import { Globe2 } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../../data/profile';
import { Education } from './Education';
import { Expertise } from './Expertise';
import { Skills } from './Skills';

interface AboutSectionProps {
  reducedMotion: boolean;
}

export function AboutSection({ reducedMotion }: AboutSectionProps) {
  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div {...reveal} className="max-w-4xl">
          <p className="font-ui text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[var(--copper)] mb-3">
            Get to Know Me
          </p>
          <h2
            id="about-heading"
            className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.01em] heading-highlight text-balance"
          >
            {PROFILE.aboutHeading}
          </h2>
        </motion.div>

        <motion.div
          {...reveal}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-translucent)] p-6 sm:p-8 space-y-4 theme-transition">
            {PROFILE.aboutParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="font-body text-base sm:text-[17px] leading-[1.75] text-[var(--text-secondary)]"
              >
                {para}
              </p>
            ))}
          </div>

          <aside className="lg:col-span-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-translucent)] p-6 sm:p-7 theme-transition space-y-6">
            <div>
              <div className="flex items-center gap-2.5 text-[var(--copper)] mb-3">
                <Globe2 className="w-4 h-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
                <h3 className="font-ui text-xs font-semibold uppercase tracking-[0.14em]">
                  Languages
                </h3>
              </div>
              <dl className="divide-y divide-[var(--border-subtle)]">
                {PROFILE.languages.map((lang) => (
                  <div
                    key={lang.language}
                    className="py-2.5 flex items-center justify-between gap-4"
                  >
                    <dt className="font-ui text-sm font-medium text-[var(--text-primary)]">
                      {lang.language}
                    </dt>
                    <dd className="font-body text-sm text-[var(--text-secondary)]">
                      {lang.level}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="h-px bg-[var(--border-subtle)]" />

            <div>
              <h3 className="font-ui text-xs font-semibold uppercase tracking-[0.14em] text-[var(--copper)] mb-2">
                Professional Focus
              </h3>
              <p className="font-body text-sm leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.openToOpportunitiesNote}
              </p>
            </div>
          </aside>
        </motion.div>

        <Education />
        <Expertise />
        <Skills />
      </div>
    </section>
  );
}

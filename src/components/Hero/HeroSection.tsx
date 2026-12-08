import { useState } from 'react';
import { ArrowDown, ArrowRight, BriefcaseBusiness, FileText, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../../data/profile';
import type { ThemeMode } from '../../hooks/useTheme';

interface HeroSectionProps {
  theme: ThemeMode;
  reducedMotion: boolean;
}

const LIGHT_PORTRAIT_SRC = '/assets/image_1_9e06fd53.png';
const DARK_PORTRAIT_SRC = '/assets/image_2_300c4fba.png';

export function HeroSection({ theme, reducedMotion }: HeroSectionProps) {
  const [resumeNoticeVisible, setResumeNoticeVisible] = useState(false);
  const [lightPortraitFailed, setLightPortraitFailed] = useState(false);
  const [darkPortraitFailed, setDarkPortraitFailed] = useState(false);

  const isDark = theme === 'dark';

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleResumeClick = () => {
    if (PROFILE.isResumeAvailable) {
      const link = document.createElement('a');
      link.href = PROFILE.resumeAssetPath;
      link.download = 'A_Abdul_Kadar_Imran_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setResumeNoticeVisible((prev) => !prev);
  };

  const animProps = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.65,
            delay,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        };

  const uniformCtaClass =
    'inline-flex items-center justify-center gap-2.5 w-[250px] sm:w-[218px] h-[48px] px-5 rounded-full font-ui text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer';

  const portraitFadeClass = reducedMotion
    ? 'transition-none'
    : 'transition-opacity duration-700 ease-in-out';

  const bothFailed = lightPortraitFailed && darkPortraitFailed;

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden"
    >
      {/* Directional contrast scrim preserving full globe visibility */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'var(--hero-scrim)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
          {/* Left Column: Editorial Hero Copy & Equal-Sized CTAs */}
          <div className="lg:col-span-7 text-center sm:text-left">
            <motion.p
              {...animProps(0.05)}
              className="font-ui text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[var(--copper)] mb-5"
            >
              {PROFILE.heroEyebrow}
            </motion.p>

            <motion.h1
              {...animProps(0.14)}
              className="font-display text-[clamp(2.6rem,5.1vw,4.55rem)] font-semibold leading-[1.04] tracking-[-0.015em] heading-highlight text-balance mb-6"
            >
              Building Meaningful
              <br />
              Business Relationships.
            </motion.h1>

            <motion.p
              {...animProps(0.24)}
              className="font-body text-base sm:text-lg leading-[1.7] text-[var(--text-primary)] max-w-[58ch] mx-auto sm:mx-0 mb-4"
            >
              {PROFILE.heroDescription}
            </motion.p>

            <motion.p
              {...animProps(0.3)}
              className="font-ui text-sm font-medium text-[var(--text-primary)] mb-9"
            >
              {PROFILE.supportingMessage}
            </motion.p>

            <motion.div
              {...animProps(0.38)}
              className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center sm:justify-start gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className={`${uniformCtaClass} bg-[var(--copper)] hover:bg-[var(--copper-hover)] text-[#FAF6EF] shadow-sm`}
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </button>

              <a
                href="/assets/Imran_Business%20Development%20Executive.pdf"
                download="Imran_Business_Development_Executive.pdf"
                className={`${uniformCtaClass} border border-[var(--border-subtle)] bg-[var(--bg-card-translucent)] hover:border-[var(--copper)] text-[var(--text-primary)]`}
              >
                <FileText
                  className="w-4 h-4 text-[var(--copper)] shrink-0"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => scrollTo('experience')}
                className={`${uniformCtaClass} border border-[var(--border-subtle)] bg-[var(--bg-card-translucent)] hover:border-[var(--copper)] text-[var(--text-primary)]`}
              >
                <BriefcaseBusiness className="w-4 h-4 text-[var(--copper)] shrink-0" strokeWidth={1.85} aria-hidden="true" />
                <span>Explore My Experience</span>
              </button>
            </motion.div>

            {resumeNoticeVisible && !PROFILE.isResumeAvailable && (
              <div
                role="status"
                className="mt-5 max-w-xl mx-auto sm:mx-0 text-left rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3.5 text-sm text-[var(--text-primary)] flex items-start gap-3 theme-transition"
              >
                <Info className="w-4 h-4 text-[var(--copper)] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[var(--text-primary)] font-medium">
                    Verified resume PDF pending upload
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                    The resume download slot is configured at{' '}
                    <code className="font-mono text-xs text-[var(--copper)]">
                      {PROFILE.resumeAssetPath}
                    </code>
                    . You can request a copy directly via{' '}
                    <button
                      type="button"
                      onClick={() => scrollTo('contact')}
                      className="underline text-[var(--copper)] hover:text-[var(--copper-hover)] cursor-pointer font-medium"
                    >
                      Contact
                    </button>
                    .
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Theme-Synced Cross-Fading Portrait Cutouts */}
          <motion.div
            {...animProps(0.22)}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-[280px] sm:w-[340px] lg:w-[390px] xl:w-[430px] aspect-[3/4]">
              {/* Subtle warm copper ambient halo behind portrait */}
              <div
                className="absolute inset-x-4 bottom-6 top-10 rounded-full blur-3xl opacity-35 pointer-events-none theme-transition"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, var(--copper) 0%, transparent 72%)',
                }}
                aria-hidden="true"
              />

              {!bothFailed ? (
                <div className="relative w-full h-full [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]">
                  {!lightPortraitFailed && (
                    <img
                      src={LIGHT_PORTRAIT_SRC}
                      alt={`${PROFILE.fullName} — Business Development Executive portrait`}
                      referrerPolicy="no-referrer"
                      onLoad={() => setLightPortraitFailed(false)}
                      onError={() => setLightPortraitFailed(true)}
                      className={`absolute inset-0 w-full h-full object-contain object-bottom select-none pointer-events-none ${portraitFadeClass} ${
                        isDark ? 'opacity-0' : 'opacity-100'
                      }`}
                    />
                  )}
                  {!darkPortraitFailed && (
                    <img
                      src={DARK_PORTRAIT_SRC}
                      alt={`${PROFILE.fullName} — Business Development Executive portrait`}
                      referrerPolicy="no-referrer"
                      onLoad={() => setDarkPortraitFailed(false)}
                      onError={() => setDarkPortraitFailed(true)}
                      className={`absolute inset-0 w-full h-full object-contain object-bottom select-none pointer-events-none ${portraitFadeClass} ${
                        isDark ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  )}
                </div>
              ) : (
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="w-56 h-56 rounded-full border border-[var(--copper)]/60 bg-[var(--bg-card-translucent)] flex flex-col items-center justify-center text-center p-6">
                    <span className="font-display text-5xl font-semibold heading-highlight">
                      {PROFILE.monogram}
                    </span>
                    <span className="font-ui text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] mt-2">
                      {PROFILE.fullName}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-10 mt-8 lg:mt-4 flex justify-center sm:justify-start">
        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="inline-flex items-center gap-2.5 font-ui text-xs font-medium tracking-[0.14em] uppercase text-[var(--text-primary)] hover:text-[var(--copper)] transition-colors cursor-pointer py-2"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-translucent)]">
            <ArrowDown className="w-3.5 h-3.5 text-[var(--copper)]" aria-hidden="true" />
          </span>
          <span>Scroll to explore</span>
        </button>
      </div>
    </section>
  );
}

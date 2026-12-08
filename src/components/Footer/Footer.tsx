import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 px-4 sm:px-6 lg:px-8 pb-8 pt-6">
      <div className="max-w-[1280px] mx-auto">
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl sm:rounded-full border border-[var(--copper)] px-5 sm:px-7 py-4 sm:py-3.5 theme-transition"
          style={{
            backgroundColor: 'var(--bg-nav)',
            boxShadow: 'var(--footer-glow)',
          }}
        >
          {/* LEFT: IMRAN with Business Development Executive description */}
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--copper)] bg-[var(--bg-secondary)] font-display text-base font-semibold tracking-wider text-[var(--text-primary)] shrink-0">
              {PROFILE.monogram}
            </span>
            <div>
              <p className="font-display text-xl sm:text-2xl font-semibold tracking-wide heading-highlight leading-none">
                {PROFILE.brandName}
              </p>
              <p className="font-ui text-xs sm:text-[13px] font-medium text-[var(--text-secondary)] mt-1">
                Business Development Executive
              </p>
            </div>
          </div>

          {/* CENTER: Subtle copyright */}
          <p className="font-ui text-xs text-[var(--text-secondary)] text-center order-last sm:order-none">
            &copy; <span className="tabular-nums">{year}</span> {PROFILE.fullName}
          </p>

          {/* RIGHT: Back to the Top button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to the top"
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 rounded-full bg-[var(--copper)] hover:bg-[var(--copper-hover)] text-[#FAF6EF] font-ui text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer shadow-sm"
          >
            <span>Back to the Top</span>
            <ArrowUp className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

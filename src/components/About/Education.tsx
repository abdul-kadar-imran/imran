import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../../data/education';

export function Education() {
  return (
    <div className="mt-14">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h3 className="font-display text-2xl sm:text-3xl font-semibold heading-highlight">
          Education
        </h3>
        <span className="font-ui text-xs font-medium tracking-[0.14em] uppercase text-[var(--text-secondary)]">
          Academic Foundation
        </span>
      </div>

      <div className="space-y-4">
        {EDUCATION.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-translucent)] p-6 sm:p-8 theme-transition"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--copper)] shrink-0 mt-0.5">
                  <GraduationCap className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-ui text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                    {item.degree}
                  </h4>
                  <p className="font-body text-sm sm:text-base font-medium text-[var(--copper)] mt-1">
                    {item.specialisation}
                  </p>
                  <p className="font-body text-sm sm:text-[15px] text-[var(--text-secondary)] mt-2">
                    {item.institution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 lg:text-right pl-15 lg:pl-0 border-t lg:border-t-0 border-[var(--border-subtle)] pt-4 lg:pt-0 shrink-0">
                <div>
                  <p className="font-ui text-xs uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    Duration
                  </p>
                  <p className="font-ui text-base font-semibold text-[var(--text-primary)] tabular-nums mt-0.5">
                    {item.duration}
                  </p>
                </div>
                <div className="h-8 w-px bg-[var(--border-subtle)] hidden sm:block" aria-hidden="true" />
                <div>
                  <p className="font-ui text-xs uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    CGPA
                  </p>
                  <p className="font-ui text-base font-semibold text-[var(--copper)] tabular-nums mt-0.5">
                    {item.cgpa}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

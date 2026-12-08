import { Building2, Calendar, MapPin } from 'lucide-react';
import { WORK_EXPERIENCE } from '../../data/experience';

export function ExperienceTimeline() {
  return (
    <div className="mt-10">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h3 className="font-display text-2xl sm:text-3xl font-semibold heading-highlight">
          Professional Experience
        </h3>
        <span className="font-ui text-xs font-medium tracking-[0.14em] uppercase text-[var(--text-secondary)]">
          Client &amp; Delivery Role
        </span>
      </div>

      <div className="space-y-6">
        {WORK_EXPERIENCE.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-translucent)] p-6 sm:p-8 theme-transition"
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
              <div>
                <p className="font-ui text-xs font-medium uppercase tracking-[0.14em] text-[var(--copper)] mb-2">
                  {item.focusLabel}
                </p>
                <h4 className="font-display text-2xl sm:text-3xl font-semibold heading-highlight">
                  {item.position}
                </h4>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                    <Building2 className="w-4 h-4 text-[var(--copper)] shrink-0" aria-hidden="true" />
                    <span>{item.company}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[var(--copper)] shrink-0" aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 font-ui text-sm font-medium text-[var(--text-primary)] tabular-nums shrink-0 lg:pt-1">
                <Calendar className="w-4 h-4 text-[var(--copper)] shrink-0" aria-hidden="true" />
                <span>{item.duration}</span>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="font-ui text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-4">
                Key Responsibilities — Business Development, Client Relations &amp; Digital Support
              </h5>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3.5">
                {item.responsibilities.map((resp, idx) => (
                  <li
                    key={idx}
                    className="font-body text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)] flex items-start gap-3"
                  >
                    <span className="font-ui text-xs font-semibold text-[var(--copper)] tabular-nums mt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

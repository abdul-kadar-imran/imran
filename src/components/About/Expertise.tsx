import { COMPETENCIES } from '../../data/competencies';

export function Expertise() {
  return (
    <div className="mt-16">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h3 className="font-display text-2xl sm:text-3xl font-semibold heading-highlight">
          Core Competencies
        </h3>
        <span className="font-ui text-xs font-medium tracking-[0.14em] uppercase text-[var(--text-secondary)]">
          Business &amp; Client Capabilities
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {COMPETENCIES.map((group, index) => (
          <article
            key={group.id}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-translucent)] p-6 sm:p-7 theme-transition hover:border-[var(--copper)]/60"
          >
            <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <h4 className="font-ui text-lg font-semibold text-[var(--text-primary)]">
                <span className="text-[var(--copper)] font-display text-xl mr-2 tabular-nums">
                  0{index + 1}.
                </span>
                {group.title}
              </h4>
              <span className="font-ui text-xs text-[var(--text-secondary)] whitespace-nowrap">
                {group.subtitle}
              </span>
            </div>

            <ul className="mt-4 space-y-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="font-body text-sm sm:text-[15px] text-[var(--text-secondary)] flex items-start gap-3"
                >
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--copper)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

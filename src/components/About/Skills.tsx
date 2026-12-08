import {
  Briefcase,
  Code2,
  FileSpreadsheet,
  Handshake,
  Megaphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { SKILL_GROUPS, type SkillIconKey } from '../../data/skills';

const SKILL_ICONS: Record<SkillIconKey, typeof TrendingUp> = {
  trending: TrendingUp,
  handshake: Handshake,
  fileSpreadsheet: FileSpreadsheet,
  megaphone: Megaphone,
  briefcase: Briefcase,
  code: Code2,
  sparkles: Sparkles,
};

export function Skills() {
  return (
    <div className="mt-16">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h3 className="font-display text-2xl sm:text-3xl font-semibold heading-highlight">
          Skills &amp; Domain Knowledge
        </h3>
        <span className="font-ui text-xs font-medium tracking-[0.14em] uppercase text-[var(--text-secondary)]">
          Organised Capabilities
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILL_GROUPS.map((group) => {
          const Icon = SKILL_ICONS[group.icon];
          return (
            <article
              key={group.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-translucent)] p-6 theme-transition hover:border-[var(--copper)]/60 flex flex-col"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-[var(--border-subtle)]">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--copper)] shrink-0">
                  <Icon className="w-[18px] h-[18px]" strokeWidth={1.85} aria-hidden="true" />
                </span>
                <h4 className="font-ui text-base font-semibold text-[var(--text-primary)] leading-snug">
                  {group.category}
                </h4>
              </div>

              <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                {group.skills.map((skill) => (
                  <li key={skill} className="leading-relaxed">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}

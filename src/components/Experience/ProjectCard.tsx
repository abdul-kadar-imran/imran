import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-translucent)] overflow-hidden theme-transition hover:border-[var(--copper)]/70 flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]">
        {!imageError ? (
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--bg-muted)]">
            <Layers
              className="w-9 h-9 text-[var(--copper)] mb-3"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <p className="font-display text-2xl font-semibold heading-highlight">
              {project.name}
            </p>
            <p className="font-ui text-xs text-[var(--text-secondary)] mt-1">
              {project.categoryLabel}
            </p>
          </div>
        )}
      </div>

      <div className="p-6 sm:p-8 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs font-ui text-[var(--text-secondary)] mb-2">
          <span className="font-semibold text-[var(--copper)] tabular-nums">
            Project {project.number}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.categoryLabel}</span>
        </div>

        <h4 className="font-display text-2xl sm:text-[30px] font-semibold heading-highlight leading-tight">
          {project.name}
        </h4>

        <div className="mt-5 pt-5 border-t border-[var(--border-subtle)] flex-1">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.14em] text-[var(--copper)] mb-3.5">
            Key modules
          </p>
          <ul className="space-y-2.5">
            {project.keyModules.map((mod) => (
              <li
                key={mod.title}
                className="font-body text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)] flex items-start gap-2.5"
              >
                <span
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--copper)] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-ui font-semibold text-[var(--text-primary)]">
                    {mod.title}:
                  </strong>{' '}
                  {mod.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex justify-center">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-2.5 rounded-full bg-[var(--copper)] hover:bg-[var(--copper-hover)] text-[#FAF6EF] font-ui text-sm font-semibold whitespace-nowrap shrink-0 transition-colors shadow-sm"
          >
            <span>View Project</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

import { useEffect, useRef } from 'react';
import { BriefcaseBusiness, House, Mail, UserRound, X } from 'lucide-react';
import type { SectionId } from '../../hooks/useActiveSection';

export interface MobileNavItem {
  id: SectionId;
  label: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  items: MobileNavItem[];
  activeSection: SectionId;
  onSelect: (id: SectionId) => void;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

const ICONS: Record<SectionId, typeof House> = {
  home: House,
  about: UserRound,
  experience: BriefcaseBusiness,
  contact: Mail,
};

export function MobileMenu({
  isOpen,
  items,
  activeSection,
  onSelect,
  onClose,
  returnFocusRef,
}: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const timer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 20);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
          return;
        }
        if (e.key === 'Tab' && panelRef.current) {
          const focusables = panelRef.current.querySelectorAll<HTMLElement>(
            'button, a[href], [tabindex]:not([tabindex="-1"])'
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = previousOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      returnFocusRef.current?.focus();
    }
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden flex items-start justify-center px-4 pt-4 pb-6"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-black/55 transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        className="relative z-10 w-full max-w-md rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-2xl theme-transition"
      >
        <div className="flex items-center justify-between pb-4">
          <span className="font-ui text-base font-semibold tracking-tight text-[var(--text-primary)]">
            Menu
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--copper)] hover:text-[var(--copper)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
          </button>
        </div>

        <div className="h-px w-full bg-[var(--border-subtle)] mb-4" />

        <nav aria-label="Mobile navigation">
          <ul className="flex flex-col gap-2">
            {items.map((item) => {
              const Icon = ICONS[item.id];
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelect(item.id);
                      onClose();
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center gap-3.5 w-full min-h-[48px] px-4 py-3 rounded-2xl font-ui text-base font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-[var(--copper)] text-[#FAF6EF]'
                        : 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--copper-soft)]'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 shrink-0 ${
                        isActive ? 'text-[#FAF6EF]' : 'text-[var(--copper)]'
                      }`}
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}

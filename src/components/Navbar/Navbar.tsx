import { useCallback, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import type { SectionId } from '../../hooks/useActiveSection';
import type { ThemeMode } from '../../hooks/useTheme';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import { MobileMenu, type MobileNavItem } from './MobileMenu';
import { NavLink } from './NavLink';

interface NavbarProps {
  activeSection: SectionId;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS: MobileNavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const scrollToSection = useCallback((id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4">
        <div className="max-w-[1280px] mx-auto pointer-events-auto">
          <div
            className="flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:items-center gap-4 rounded-full border border-[var(--border-subtle)] px-3.5 sm:px-5 py-2 sm:py-2.5 theme-transition"
            style={{
              backgroundColor: 'var(--bg-nav)',
              boxShadow: 'var(--shadow-elevated)',
            }}
          >
            {/* LEFT: Circular monogram AI + Full Name */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="flex items-center gap-3 min-w-0 shrink-0 group md:justify-self-start"
              aria-label={`${PROFILE.fullName} — Back to top`}
            >
              <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[var(--copper)] bg-[var(--bg-secondary)] font-display text-sm sm:text-base font-semibold tracking-wider text-[var(--text-primary)] group-hover:border-[var(--copper-hover)] transition-colors shrink-0">
                {PROFILE.monogram}
              </span>
              <span className="font-ui text-sm sm:text-[15px] font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap truncate max-w-[175px] sm:max-w-none">
                {PROFILE.fullName}
              </span>
            </a>

            {/* CENTRE: Separate rounded navigation capsule (Desktop) */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center justify-self-center gap-1 rounded-full border border-[var(--border-subtle)] p-1 theme-transition"
              style={{ backgroundColor: 'var(--bg-nav-capsule)' }}
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.id}
                  id={item.id}
                  label={item.label}
                  isActive={activeSection === item.id}
                  onSelect={scrollToSection}
                />
              ))}
            </nav>

            {/* RIGHT: Theme toggle + Mobile menu trigger */}
            <div className="flex items-center gap-2 shrink-0 md:justify-self-end">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                className="md:hidden inline-flex items-center justify-center w-10 h-10 min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--copper)] hover:text-[var(--copper)] transition-colors cursor-pointer shrink-0"
              >
                <Menu className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        items={NAV_ITEMS}
        activeSection={activeSection}
        onSelect={scrollToSection}
        onClose={() => setMobileOpen(false)}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}

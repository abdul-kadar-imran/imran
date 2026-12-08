import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../../hooks/useTheme';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
  className?: string;
}

export function ThemeToggle({
  theme,
  onToggle,
  className = '',
}: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to Porcelain light theme' : 'Switch to Espresso dark theme'}
      className={`inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--copper)] hover:border-[var(--copper)] hover:text-[var(--copper-hover)] active:scale-95 transition-all duration-200 cursor-pointer shrink-0 ${className}`}
    >
      {isDark ? (
        <Sun className="w-[18px] h-[18px]" strokeWidth={1.85} aria-hidden="true" />
      ) : (
        <Moon className="w-[18px] h-[18px]" strokeWidth={1.85} aria-hidden="true" />
      )}
    </button>
  );
}

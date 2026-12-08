import type { SectionId } from '../../hooks/useActiveSection';

interface NavLinkProps {
  id: SectionId;
  label: string;
  isActive: boolean;
  onSelect: (id: SectionId) => void;
}

export function NavLink({ id, label, isActive, onSelect }: NavLinkProps) {
  return (
    <a
      href={`#${id}`}
      onClick={(e) => {
        e.preventDefault();
        onSelect(id);
      }}
      aria-current={isActive ? 'page' : undefined}
      className={`font-ui text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap shrink-0 transition-all duration-200 ${
        isActive
          ? 'bg-[var(--copper)] text-[#FAF6EF] shadow-sm'
          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--copper-soft)]'
      }`}
    >
      {label}
    </a>
  );
}

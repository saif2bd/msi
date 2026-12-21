import type { ProjectStatus } from '../data/projects';
import type { ResearchStatus } from '../data/research';

type CombinedStatus = ProjectStatus | ResearchStatus;

const STATUS_STYLE: Record<CombinedStatus, string> = {
  documented: 'text-[var(--accent-teal)]',
  published: 'text-[var(--accent-teal)]',
  presented: 'text-[var(--accent-primary)]',
  ongoing: 'text-[var(--accent-primary)]',
  planned: 'text-[var(--accent-amber)]',
  demo: 'text-[var(--accent-amber)]',
};

interface StatusTextProps {
  status: CombinedStatus;
  label: string;
  className?: string;
}

export function StatusText({ status, label, className = '' }: StatusTextProps) {
  return (
    <span className={`font-semibold text-[13px] tracking-[-0.01em] whitespace-nowrap ${STATUS_STYLE[status]} ${className}`}>
      {label}
    </span>
  );
}

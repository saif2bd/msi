import { ArrowLeft } from 'lucide-react';
import { hrefFor } from '../hooks/useHashRouter';

interface NotFoundPageProps {
  missingPath: string;
  navigate: (to: string) => void;
}

export function NotFoundPage({ missingPath, navigate }: NotFoundPageProps) {
  return (
    <div className="container-editorial py-24 sm:py-32 text-center max-w-2xl">
      <p className="text-[13px] font-semibold text-[var(--accent-primary)] font-mono-tech">404</p>
      <h1 className="mt-2 font-display text-4xl sm:text-[42px] text-[var(--ink)] leading-tight">
        Page not found
      </h1>
      <p className="mt-4 text-[15.5px] text-[var(--ink-secondary)] leading-relaxed">
        The route <span className="font-mono-tech text-[13.5px] text-[var(--ink)]">{missingPath}</span> does not match any portfolio page, project case study, or research summary.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href={hrefFor('/')}
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--accent-primary)] text-white dark:text-[#0b1220] text-[14px] font-semibold hover:bg-[var(--accent-primary-hover)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return home</span>
        </a>
        <a
          href={hrefFor('/projects')}
          onClick={(e) => {
            e.preventDefault();
            navigate('/projects');
          }}
          className="px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-[14px] font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors"
        >
          Browse projects
        </a>
        <a
          href={hrefFor('/research')}
          onClick={(e) => {
            e.preventDefault();
            navigate('/research');
          }}
          className="px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-[14px] font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors"
        >
          View research
        </a>
      </div>
    </div>
  );
}

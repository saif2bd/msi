import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ResearchRecord } from '../data/research';
import { hrefFor } from '../hooks/useHashRouter';
import { CopyButton } from '../components/CopyButton';
import { ResearchVisual } from '../components/ResearchVisual';
import { StatusText } from '../components/StatusText';

interface ResearchDetailPageProps {
  item: ResearchRecord;
  navigate: (to: string) => void;
}

export function ResearchDetailPage({ item, navigate }: ResearchDetailPageProps) {
  return (
    <article className="container-editorial py-10 sm:py-14">
      <a
        href={hrefFor('/research')}
        onClick={(e) => {
          e.preventDefault();
          navigate('/research');
        }}
        className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to research</span>
      </a>

      <header className="mt-7 max-w-4xl">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] text-[var(--ink-muted)]">
          <StatusText status={item.status} label={item.statusLabel} />
          <span aria-hidden="true">·</span>
          <span>{item.venue}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{item.date}</span>
        </div>

        <h1 className="mt-3 font-display text-[clamp(1.8rem,3.4vw,2.65rem)] leading-[1.18] tracking-[-0.02em] text-[var(--ink)]">
          {item.title}
        </h1>

        <p className="mt-3 text-[14px] font-medium text-[var(--ink-secondary)]">
          {item.authorRole} · {item.venueMeta}
        </p>

        {item.awardNote && (
          <p className="mt-3 text-[14px] font-semibold text-[var(--accent-amber)]">
            {item.awardNote}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {item.doiUrl && (
            <a
              href={item.doiUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[var(--accent-primary)] text-white dark:text-[#0b1220] text-[13.5px] font-semibold hover:bg-[var(--accent-primary-hover)] transition-colors whitespace-nowrap"
            >
              <span>View publisher record (DOI)</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
          {item.doi && <CopyButton value={item.doi} label="Copy DOI" copiedLabel="DOI copied" />}
          <CopyButton value={item.citation} label="Copy citation" copiedLabel="Citation copied" />
          {item.relatedProjectSlug && (
            <a
              href={hrefFor(`/projects/${item.relatedProjectSlug}`)}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/projects/${item.relatedProjectSlug}`);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] text-[13.5px] font-semibold hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap"
            >
              <span>Related project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      <div className="mt-10 max-w-4xl">
        <ResearchVisual kind={item.visualKind} caption={item.visualCaption} />
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-8 space-y-9">
          <section>
            <h2 className="font-display text-2xl text-[var(--ink)]">Plain-language summary</h2>
            <p className="mt-3 text-[15.5px] text-[var(--ink-secondary)] leading-[1.7] max-w-[68ch]">
              {item.summary}
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--ink)]">Methodology</h2>
            <ul className="mt-3 space-y-2.5 text-[15px] text-[var(--ink-secondary)] list-disc pl-5 leading-relaxed max-w-[68ch]">
              {item.methodology.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--ink)]">Role & documented contributions</h2>
            <p className="mt-2 text-[14.5px] text-[var(--ink-muted)]">{item.authorsLine}</p>
            <ul className="mt-3 space-y-2.5 text-[15px] text-[var(--ink-secondary)] list-disc pl-5 leading-relaxed max-w-[68ch]">
              {item.contributions.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--ink)]">Findings & scope limitations</h2>
            <ul className="mt-3 space-y-2.5 text-[15px] text-[var(--ink-secondary)] list-disc pl-5 leading-relaxed max-w-[68ch]">
              {item.findingsAndLimitations.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-lg bg-[var(--surface)] border border-[var(--border)] space-y-5">
            <div>
              <h2 className="text-[12.5px] font-semibold text-[var(--ink-muted)]">Bibliographic citation</h2>
              <p className="mt-2 text-[13px] font-mono-tech text-[var(--ink-secondary)] leading-relaxed break-words">
                {item.citation}
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--border)]">
              <h2 className="text-[12.5px] font-semibold text-[var(--ink-muted)]">Topics</h2>
              <p className="mt-1.5 text-[13.5px] text-[var(--ink-secondary)]">
                {item.topics.join(' · ')}
              </p>
            </div>
            {!item.doi && (
              <div className="pt-4 border-t border-[var(--border)]">
                <p className="text-[12.5px] text-[var(--ink-muted)]">
                  No DOI is assigned or supplied for this entry.
                </p>
              </div>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
}

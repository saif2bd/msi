import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { RESEARCH_INTERESTS, RESEARCH_ITEMS } from '../data/research';
import { hrefFor } from '../hooks/useHashRouter';
import { CopyButton } from '../components/CopyButton';
import { StatusText } from '../components/StatusText';

interface ResearchPageProps {
  navigate: (to: string) => void;
}

export function ResearchPage({ navigate }: ResearchPageProps) {
  const published = RESEARCH_ITEMS.filter((r) => r.status === 'published');
  const presented = RESEARCH_ITEMS.filter((r) => r.status === 'presented');
  const ongoing = RESEARCH_ITEMS.filter((r) => r.status === 'ongoing');

  return (
    <div className="container-editorial py-12 sm:py-16">
      <div className="max-w-3xl">
        <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
          Research & publications
        </h1>
        <p className="mt-3 text-[15.5px] text-[var(--ink-secondary)] leading-relaxed">
          Two peer-reviewed journal publications (MDPI), one award-winning conference presentation (ISBCE 2026), and one ongoing simulation-based manuscript separated clearly from published work.
        </p>
      </div>

      {/* Research Interests */}
      <section className="mt-8 pb-8 border-b border-[var(--border)]">
        <h2 className="text-[13px] font-semibold text-[var(--ink-muted)] mb-2">Research interests</h2>
        <p className="text-[15px] text-[var(--ink)] leading-relaxed">
          {RESEARCH_INTERESTS.join(' · ')}
        </p>
      </section>

      {/* Published Journal Articles */}
      <section className="mt-12">
        <h2 className="font-display text-2xl sm:text-[28px] text-[var(--ink)]">
          Peer-reviewed journal articles
        </h2>
        <p className="mt-1.5 text-[14px] text-[var(--ink-secondary)]">
          Bibliographic citations, verified DOI links, and explicit co-author role attribution.
        </p>

        <div className="mt-6 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {published.map((paper) => (
            <article key={paper.id} className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-3 space-y-1 text-[13px]">
                <StatusText status={paper.status} label="Published" />
                <p className="font-semibold text-[var(--ink)]">{paper.venue}</p>
                <p className="text-[var(--ink-muted)] tabular-nums">{paper.date}</p>
                <p className="text-[var(--ink-secondary)] pt-1">{paper.authorRole}</p>
              </div>
              <div className="lg:col-span-9">
                <h3 className="font-display text-2xl leading-[1.28] text-[var(--ink)]">
                  <a
                    href={hrefFor(`/research/${paper.slug}`)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/research/${paper.slug}`);
                    }}
                    className="hover:text-[var(--accent-primary)] transition-colors"
                  >
                    {paper.title}
                  </a>
                </h3>
                <p className="mt-2 text-[13px] text-[var(--ink-muted)] font-mono-tech">
                  {paper.venueMeta}
                </p>
                <p className="mt-3 text-[15px] text-[var(--ink-secondary)] leading-relaxed max-w-[70ch]">
                  {paper.summary}
                </p>
                <p className="mt-3 text-[13.5px] text-[var(--ink-secondary)]">
                  <span className="font-semibold text-[var(--ink)]">Documented contribution: </span>
                  {paper.contributions.join(' ')}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={hrefFor(`/research/${paper.slug}`)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/research/${paper.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[var(--accent-primary)] text-white dark:text-[#0b1220] text-[13px] font-semibold hover:bg-[var(--accent-primary-hover)] transition-colors whitespace-nowrap"
                  >
                    <span>Read summary</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  {paper.doiUrl && (
                    <a
                      href={paper.doiUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-[13px] font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap"
                    >
                      <span>Open DOI</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {paper.doi && <CopyButton value={paper.doi} label="Copy DOI" copiedLabel="DOI copied" />}
                  <CopyButton value={paper.citation} label="Copy citation" copiedLabel="Citation copied" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Conference Research & Award */}
      <section className="mt-14">
        <h2 className="font-display text-2xl sm:text-[28px] text-[var(--ink)]">
          Conference research & recognition
        </h2>
        <div className="mt-6 space-y-6">
          {presented.map((item) => (
            <article key={item.id} className="p-6 sm:p-7 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px]">
                <StatusText status={item.status} label={item.statusLabel} />
                <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
                <span className="text-[var(--ink-muted)] tabular-nums">{item.date}</span>
              </div>
              <h3 className="mt-2.5 font-display text-2xl leading-[1.28] text-[var(--ink)]">
                <a
                  href={hrefFor(`/research/${item.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/research/${item.slug}`);
                  }}
                  className="hover:text-[var(--accent-primary)] transition-colors"
                >
                  {item.title}
                </a>
              </h3>
              <p className="mt-2 text-[13.5px] font-medium text-[var(--accent-amber)]">
                {item.awardNote}
              </p>
              <p className="mt-2 text-[13.5px] text-[var(--ink-muted)]">
                {item.venue} · {item.authorsLine}
              </p>
              <p className="mt-3 text-[15px] text-[var(--ink-secondary)] leading-relaxed max-w-[70ch]">
                {item.summary}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={hrefFor(`/research/${item.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/research/${item.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  <span>Open conference details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <CopyButton value={item.citation} label="Copy citation" copiedLabel="Citation copied" variant="subtle" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Ongoing Research (clearly separated) */}
      <section className="mt-14">
        <h2 className="font-display text-2xl sm:text-[28px] text-[var(--ink)]">
          Ongoing research (unpublished)
        </h2>
        <p className="mt-1.5 text-[14px] text-[var(--ink-secondary)]">
          Separated from published work. Simulation-only manuscripts in preparation do not have public downloads or empirical claims yet.
        </p>
        <div className="mt-6 space-y-6">
          {ongoing.map((item) => (
            <article
              key={item.id}
              className="p-6 sm:p-7 rounded-lg bg-[var(--surface-tint)] border border-dashed border-[var(--border-strong)]"
            >
              <div className="flex flex-wrap items-center gap-x-2.5 text-[13px]">
                <StatusText status={item.status} label={item.statusLabel} />
                <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
                <span className="text-[var(--ink-muted)]">{item.venueMeta}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl text-[var(--ink)]">
                <a
                  href={hrefFor(`/research/${item.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/research/${item.slug}`);
                  }}
                  className="hover:text-[var(--accent-primary)] transition-colors"
                >
                  {item.title}
                </a>
              </h3>
              <p className="mt-3 text-[15px] text-[var(--ink-secondary)] leading-relaxed max-w-[70ch]">
                {item.summary}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-5">
                <a
                  href={hrefFor(`/research/${item.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/research/${item.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  <span>Read research design</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                {item.relatedProjectSlug && (
                  <a
                    href={hrefFor(`/projects/${item.relatedProjectSlug}`)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/projects/${item.relatedProjectSlug}`);
                    }}
                    className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  >
                    <span>Linked project entry</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

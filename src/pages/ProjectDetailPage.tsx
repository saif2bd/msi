import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectRecord } from '../data/projects';
import { hrefFor } from '../hooks/useHashRouter';
import { ProjectVisual } from '../components/ProjectVisual';
import { StatusText } from '../components/StatusText';

interface ProjectDetailPageProps {
  project: ProjectRecord;
  navigate: (to: string) => void;
}

export function ProjectDetailPage({ project, navigate }: ProjectDetailPageProps) {
  const related = PROJECTS.filter(
    (p) => p.slug !== project.slug && p.category === project.category && p.status !== 'demo',
  ).slice(0, 2);

  return (
    <article className="container-editorial py-10 sm:py-14">
      <a
        href={hrefFor('/projects')}
        onClick={(e) => {
          e.preventDefault();
          navigate('/projects');
        }}
        className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to projects</span>
      </a>

      {(project.status === 'demo' || project.status === 'planned') && (
        <div className="mt-6 p-4 rounded-md border border-[var(--accent-amber)] bg-[var(--accent-amber-soft)] text-[14px] text-[var(--ink)]">
          <span className="font-semibold text-[var(--accent-amber)]">
            {project.status === 'demo' ? 'Prototype Notice — Demo Project: ' : 'Roadmap Notice — Planned Project: '}
          </span>
          {project.status === 'demo'
            ? 'This is a fictional placeholder record included solely for testing filtering and detail layouts. It does not represent real work or accomplishments.'
            : 'This entry describes a planned future build. No implementation, benchmark results, or live deployment exists yet.'}
        </div>
      )}

      <header className="mt-7 max-w-4xl">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] text-[var(--ink-muted)]">
          <StatusText status={project.status} label={project.statusLabel} />
          <span aria-hidden="true">·</span>
          <span>{project.categoryLine}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.timeframe}</span>
        </div>

        <h1 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.85rem)] leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
          {project.title}
        </h1>

        <p className="mt-4 text-[16px] sm:text-[17px] text-[var(--ink-secondary)] leading-relaxed max-w-[68ch]">
          {project.summary}
        </p>

        {/* Action Links */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[var(--accent-primary)] text-white dark:text-[#0b1220] text-[13.5px] font-semibold hover:bg-[var(--accent-primary-hover)] transition-colors whitespace-nowrap"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          ))}

          {project.relatedResearchSlug && (
            <a
              href={hrefFor(`/research/${project.relatedResearchSlug}`)}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/research/${project.relatedResearchSlug}`);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] text-[13.5px] font-semibold hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap"
            >
              <span>Open research entry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </div>

        {project.unavailableLinkNote && (
          <p className="mt-3 text-[13px] text-[var(--ink-muted)]">{project.unavailableLinkNote}</p>
        )}
      </header>

      {/* Visual preview */}
      <div className="mt-10 max-w-4xl">
        <ProjectVisual kind={project.visualKind} aspect="wide" caption={project.visualCaption} />
      </div>

      {/* Metadata strip + Case study body */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-8 space-y-10">
          <section>
            <h2 className="font-display text-2xl text-[var(--ink)]">Overview</h2>
            <p className="mt-3 text-[15.5px] text-[var(--ink-secondary)] leading-[1.7] max-w-[68ch]">
              {project.overview}
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--ink)]">Challenge</h2>
            <p className="mt-3 text-[15.5px] text-[var(--ink-secondary)] leading-[1.7] max-w-[68ch]">
              {project.challenge}
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--ink)]">Approach</h2>
            <ul className="mt-3 space-y-2.5 text-[15px] text-[var(--ink-secondary)] leading-relaxed list-disc pl-5 max-w-[68ch]">
              {project.approach.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--ink)]">
              Personal contribution vs. team output
            </h2>
            <div className="mt-3 space-y-4">
              <div>
                <h3 className="text-[14px] font-semibold text-[var(--ink)]">My contribution</h3>
                <ul className="mt-2 space-y-2 text-[15px] text-[var(--ink-secondary)] list-disc pl-5">
                  {project.personalContribution.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              {project.teamOutput && (
                <div>
                  <h3 className="text-[14px] font-semibold text-[var(--ink)]">Team context & deliverable</h3>
                  <p className="mt-1.5 text-[15px] text-[var(--ink-secondary)] leading-relaxed">
                    {project.teamOutput}
                  </p>
                </div>
              )}
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[var(--ink)]">Status, outcomes & limitations</h2>
            <div className="mt-3 space-y-4">
              <div>
                <h3 className="text-[14px] font-semibold text-[var(--ink)]">Documented status / outcomes</h3>
                <ul className="mt-2 space-y-2 text-[15px] text-[var(--ink-secondary)] list-disc pl-5">
                  {project.outcomes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-[14px] font-semibold text-[var(--ink)]">Scope boundaries & limitations</h3>
                <ul className="mt-2 space-y-2 text-[15px] text-[var(--ink-secondary)] list-disc pl-5">
                  {project.limitations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Sticky metadata column */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-lg bg-[var(--surface)] border border-[var(--border)] space-y-5">
            <div>
              <h2 className="text-[12.5px] font-semibold text-[var(--ink-muted)]">Role</h2>
              <p className="mt-1 text-[14.5px] font-medium text-[var(--ink)]">{project.roleLabel}</p>
            </div>
            <div className="pt-4 border-t border-[var(--border)]">
              <h2 className="text-[12.5px] font-semibold text-[var(--ink-muted)]">Context</h2>
              <p className="mt-1 text-[14.5px] text-[var(--ink-secondary)]">{project.teamContext}</p>
            </div>
            <div className="pt-4 border-t border-[var(--border)]">
              <h2 className="text-[12.5px] font-semibold text-[var(--ink-muted)]">Current status</h2>
              <p className="mt-1">
                <StatusText status={project.status} label={project.statusLabel} />
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--border)]">
              <h2 className="text-[12.5px] font-semibold text-[var(--ink-muted)]">Technology stack</h2>
              <p className="mt-1.5 text-[13.5px] font-mono-tech text-[var(--ink-secondary)] leading-relaxed">
                {project.stack.join(' · ')}
              </p>
            </div>
            {project.links.length > 0 && (
              <div className="pt-4 border-t border-[var(--border)] space-y-2">
                <h2 className="text-[12.5px] font-semibold text-[var(--ink-muted)]">External links</h2>
                {project.links.map((link) => (
                  <div key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[14px] font-medium text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    {link.note && <p className="text-[12px] text-[var(--ink-muted)] mt-0.5">{link.note}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Related projects */}
      {related.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[var(--border)]">
          <h2 className="font-display text-2xl text-[var(--ink)] mb-6">Related projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((item) => (
              <article
                key={item.id}
                className="p-5 rounded-lg bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors"
              >
                <div className="flex items-center gap-2 text-[12.5px] text-[var(--ink-muted)]">
                  <StatusText status={item.status} label={item.statusLabel} />
                  <span aria-hidden="true">·</span>
                  <span>{item.timeframe}</span>
                </div>
                <h3 className="mt-2 font-display text-xl text-[var(--ink)]">
                  <a
                    href={hrefFor(`/projects/${item.slug}`)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/projects/${item.slug}`);
                    }}
                    className="hover:text-[var(--accent-primary)] transition-colors"
                  >
                    {item.title}
                  </a>
                </h3>
                <p className="mt-2 text-[14px] text-[var(--ink-secondary)] leading-relaxed">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

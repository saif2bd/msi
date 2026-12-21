import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AWARDS, COMPACT_TIMELINE } from '../data/experience';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { RESEARCH_ITEMS } from '../data/research';
import { SKILL_GROUPS } from '../data/skills';
import { hrefFor } from '../hooks/useHashRouter';
import { CopyButton } from '../components/CopyButton';
import { PortraitPlaceholder } from '../components/PortraitPlaceholder';
import { ProjectVisual } from '../components/ProjectVisual';
import { StatusText } from '../components/StatusText';

interface HomePageProps {
  navigate: (to: string) => void;
}

export function HomePage({ navigate }: HomePageProps) {
  const featured = PROJECTS.filter((p) => p.featured);
  const leadProject = featured[0];
  const secondaryProjects = featured.slice(1, 5);
  const sixthProject = featured[5];

  const publishedJournals = RESEARCH_ITEMS.filter((r) => r.status === 'published');
  const conferenceItem = RESEARCH_ITEMS.find((r) => r.status === 'presented');

  return (
    <div>
      {/* 1. Editorial Hero Split */}
      <section className="container-editorial pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[13px] font-medium text-[var(--accent-primary)]">
              {PROFILE.availabilityShort} · {PROFILE.preferredInternshipLocations}
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.6rem)] leading-[1.08] tracking-[-0.025em] text-[var(--ink)]">
              {PROFILE.fullName}
            </h1>

            <p className="mt-3 text-[16px] sm:text-[17px] font-medium text-[var(--ink-secondary)]">
              {PROFILE.positioning}
            </p>

            <p className="mt-5 text-[15px] sm:text-[16px] text-[var(--ink-secondary)] leading-[1.7] max-w-[62ch]">
              {PROFILE.bioShort}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={hrefFor('/projects')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/projects');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--accent-primary)] text-white dark:text-[#0b1220] text-[14px] font-semibold hover:bg-[var(--accent-primary-hover)] transition-colors whitespace-nowrap"
              >
                <span>Explore my work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={hrefFor('/cv')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/cv');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] text-[14px] font-semibold hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap"
              >
                <span>View CV</span>
              </a>
            </div>

            <div className="mt-7 pt-5 border-t border-[var(--border)] flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--ink-secondary)]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent-primary)] transition-colors whitespace-nowrap"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent-primary)] transition-colors whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-[var(--accent-primary)] transition-colors break-all"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <PortraitPlaceholder />
          </div>
        </div>
      </section>

      {/* 2. Documented Proof Strip (strictly 4 verified facts, full width below split) */}
      <section aria-label="Documented academic and research highlights" className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="container-editorial py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {PROFILE.proofStrip.map((item) => (
              <div key={item.label} className="lg:border-r lg:last:border-r-0 border-[var(--border)] lg:pr-6">
                <p className="font-display text-3xl sm:text-[34px] leading-none font-medium text-[var(--ink)] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-2 text-[14px] font-semibold text-[var(--ink)]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[12.5px] text-[var(--ink-muted)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Work (varied editorial composition: lead horizontal + 2x2 grid + subtle research link row) */}
      <section className="container-editorial py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-[34px] leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
              Selected projects
            </h2>
            <p className="mt-2 text-[15px] text-[var(--ink-secondary)] max-w-2xl">
              Documented team and individual work across data analytics, applied AI prototypes, interactive 3D software, and database-backed web systems. All visuals are labeled illustrative previews.
            </p>
          </div>
          <a
            href={hrefFor('/projects')}
            onClick={(e) => {
              e.preventDefault();
              navigate('/projects');
            }}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)] whitespace-nowrap shrink-0"
          >
            <span>Browse all projects</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Lead horizontal feature (P1) */}
        {leadProject && (
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center p-5 sm:p-8 rounded-lg bg-[var(--surface)] border border-[var(--border)] mb-8">
            <div className="lg:col-span-7">
              <a
                href={hrefFor(`/projects/${leadProject.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/projects/${leadProject.slug}`);
                }}
                className="block rounded-md focus-visible:outline-2"
                aria-label={`Open case study for ${leadProject.shortTitle}`}
              >
                <ProjectVisual kind={leadProject.visualKind} aspect="wide" />
              </a>
            </div>
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[var(--ink-muted)]">
                <StatusText status={leadProject.status} label={leadProject.statusLabel} />
                <span aria-hidden="true">·</span>
                <span>{leadProject.timeframe}</span>
              </div>
              <h3 className="mt-2.5 font-display text-2xl sm:text-[26px] leading-[1.2] text-[var(--ink)]">
                <a
                  href={hrefFor(`/projects/${leadProject.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${leadProject.slug}`);
                  }}
                  className="hover:text-[var(--accent-primary)] transition-colors"
                >
                  {leadProject.title}
                </a>
              </h3>
              <p className="mt-2 text-[13px] text-[var(--ink-muted)]">{leadProject.categoryLine}</p>
              <p className="mt-4 text-[15px] text-[var(--ink-secondary)] leading-relaxed">
                {leadProject.summary}
              </p>
              <p className="mt-4 text-[13px] text-[var(--ink-muted)] font-mono-tech">
                {leadProject.stack.slice(0, 5).join(' · ')}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={hrefFor(`/projects/${leadProject.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${leadProject.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap"
                >
                  <span>Read case study</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                {leadProject.links[0] && (
                  <a
                    href={leadProject.links[0].url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] whitespace-nowrap"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        )}

        {/* Asymmetric 2x2 grid for P2–P5 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {secondaryProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col p-5 sm:p-6 rounded-lg bg-[var(--surface)] border border-[var(--border)] transition-colors hover:border-[var(--border-strong)]"
            >
              <a
                href={hrefFor(`/projects/${project.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/projects/${project.slug}`);
                }}
                className="block"
                aria-label={`Open case study for ${project.shortTitle}`}
              >
                <ProjectVisual kind={project.visualKind} aspect="card" />
              </a>
              <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-[var(--ink-muted)]">
                <StatusText status={project.status} label={project.statusLabel} />
                <span aria-hidden="true">·</span>
                <span>{project.timeframe}</span>
              </div>
              <h3 className="mt-2 font-display text-[21px] leading-[1.25] text-[var(--ink)]">
                <a
                  href={hrefFor(`/projects/${project.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${project.slug}`);
                  }}
                  className="hover:text-[var(--accent-primary)] transition-colors"
                >
                  {project.shortTitle}
                </a>
              </h3>
              <p className="mt-1.5 text-[12.5px] text-[var(--ink-muted)]">{project.categoryLine}</p>
              <p className="mt-3 text-[14.5px] text-[var(--ink-secondary)] leading-relaxed flex-1">
                {project.summary}
              </p>
              <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12px] text-[var(--ink-muted)] font-mono-tech">
                  {project.stack.slice(0, 3).join(' · ')}
                </span>
                <a
                  href={hrefFor(`/projects/${project.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${project.slug}`);
                  }}
                  className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap"
                >
                  <span>Case study</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Sixth featured item as compact horizontal research-linked strip */}
        {sixthProject && (
          <div className="mt-8 p-5 sm:px-7 sm:py-5 rounded-lg bg-[var(--surface-tint)] border border-[var(--border)] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-x-2 text-[12.5px] text-[var(--ink-muted)]">
                <StatusText status={sixthProject.status} label="Ongoing research project" />
                <span aria-hidden="true">·</span>
                <span>Simulation-only manuscript design</span>
              </div>
              <h3 className="mt-1.5 text-[17px] font-semibold text-[var(--ink)]">
                {sixthProject.title}
              </h3>
              <p className="mt-1 text-[14px] text-[var(--ink-secondary)]">
                {sixthProject.summary}
              </p>
            </div>
            <a
              href={hrefFor(`/projects/${sixthProject.slug}`)}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/projects/${sixthProject.slug}`);
              }}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View design notes</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </section>

      {/* 4. Research Spotlight (tinted editorial surface band) */}
      <section className="bg-[var(--surface)] border-y border-[var(--border)] py-16 sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-[34px] leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
                Research & publications
              </h2>
              <p className="mt-2 text-[15px] text-[var(--ink-secondary)] max-w-2xl">
                Peer-reviewed journal articles and award-winning conference research exploring medical deep learning, explainable AI, and leakage-safe evaluation.
              </p>
            </div>
            <a
              href={hrefFor('/research')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/research');
              }}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap shrink-0"
            >
              <span>All research</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
            {publishedJournals.map((paper) => (
              <article key={paper.id} className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-3 text-[13px]">
                  <p className="font-semibold text-[var(--accent-teal)]">{paper.venue}</p>
                  <p className="mt-1 text-[var(--ink-muted)] tabular-nums">{paper.date}</p>
                  <p className="mt-1 text-[var(--ink-secondary)]">{paper.authorRole}</p>
                </div>
                <div className="lg:col-span-9">
                  <h3 className="font-display text-[21px] sm:text-[23px] leading-[1.3] text-[var(--ink)]">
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
                  <p className="mt-2 text-[13px] text-[var(--ink-muted)]">{paper.venueMeta}</p>
                  <p className="mt-3 text-[14.5px] text-[var(--ink-secondary)] leading-relaxed max-w-[70ch]">
                    {paper.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px]">
                    <a
                      href={hrefFor(`/research/${paper.slug}`)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/research/${paper.slug}`);
                      }}
                      className="font-semibold text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>Paper summary</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    {paper.doiUrl && (
                      <a
                        href={paper.doiUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] inline-flex items-center gap-1 whitespace-nowrap"
                      >
                        <span>DOI: {paper.doi}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <CopyButton value={paper.citation} label="Copy citation" variant="subtle" />
                  </div>
                </div>
              </article>
            ))}

            {conferenceItem && (
              <article className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-3 text-[13px]">
                  <p className="font-semibold text-[var(--accent-primary)]">ISBCE 2026</p>
                  <p className="mt-1 text-[var(--ink-muted)] tabular-nums">{conferenceItem.date}</p>
                  <p className="mt-1 text-[var(--accent-amber)] font-medium">Second Prize Award</p>
                </div>
                <div className="lg:col-span-9">
                  <h3 className="font-display text-[20px] sm:text-[22px] leading-[1.3] text-[var(--ink)]">
                    <a
                      href={hrefFor(`/research/${conferenceItem.slug}`)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/research/${conferenceItem.slug}`);
                      }}
                      className="hover:text-[var(--accent-primary)] transition-colors"
                    >
                      {conferenceItem.title}
                    </a>
                  </h3>
                  <p className="mt-2 text-[13.5px] text-[var(--ink-secondary)]">
                    {conferenceItem.awardNote}. {conferenceItem.authorsLine}
                  </p>
                  <div className="mt-3">
                    <a
                      href={hrefFor(`/research/${conferenceItem.slug}`)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/research/${conferenceItem.slug}`);
                      }}
                      className="text-[13.5px] font-semibold text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Conference details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* 5. Categorized Technical Capabilities (no numeric proficiency bars) */}
      <section className="container-editorial py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-[34px] leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
              Technical capabilities
            </h2>
            <p className="mt-2 text-[15px] text-[var(--ink-secondary)] max-w-2xl">
              Grouped explicitly by evidence level—documented project use, research exposure, self-reported familiarity, and planned learning.
            </p>
          </div>
          <a
            href={hrefFor('/about')}
            onClick={(e) => {
              e.preventDefault();
              navigate('/about');
            }}
            className="text-[14px] font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
          >
            <span>Full profile & skills</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="pt-5 border-t border-[var(--border-strong)] flex flex-col">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[16px] font-semibold text-[var(--ink)]">{group.title}</h3>
              </div>
              <p className="mt-1 text-[12px] font-medium text-[var(--ink-muted)]">{group.basis}</p>
              <p className="mt-3 text-[14px] text-[var(--ink-secondary)] leading-relaxed">
                {group.items.join(' · ')}
              </p>
              {group.evidenceRoute && group.evidenceLabel && (
                <a
                  href={hrefFor(group.evidenceRoute)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(group.evidenceRoute!);
                  }}
                  className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-[var(--accent-primary)] hover:underline w-fit"
                >
                  <span>{group.evidenceLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 6. Compact Academic & Teaching Timeline + Awards Highlight */}
      <section className="bg-[var(--surface)] border-y border-[var(--border)] py-16 sm:py-20">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
              Academic & teaching timeline
            </h2>
            <p className="mt-2 text-[14.5px] text-[var(--ink-secondary)]">
              Two undergraduate Teaching Assistant appointments alongside honors study and peer-reviewed research.
            </p>
            <ol className="mt-8 divide-y divide-[var(--border)] border-t border-[var(--border)]">
              {COMPACT_TIMELINE.map((item) => (
                <li key={`${item.period}-${item.title}`} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                  <div className="sm:col-span-4 text-[13px] text-[var(--ink-muted)] tabular-nums">
                    {item.period}
                    <span className="block text-[12px] text-[var(--ink-secondary)] mt-0.5">{item.category}</span>
                  </div>
                  <div className="sm:col-span-8">
                    <h3 className="text-[15px] font-semibold text-[var(--ink)]">{item.title}</h3>
                    <p className="text-[13px] text-[var(--ink-muted)]">{item.organization}</p>
                    <p className="mt-1.5 text-[13.5px] text-[var(--ink-secondary)] leading-relaxed">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
              Honors & awards
            </h2>
            <p className="mt-2 text-[14.5px] text-[var(--ink-secondary)]">
              Recognitions documented through October 2026.
            </p>
            <div className="mt-8 space-y-6">
              {AWARDS.map((award) => (
                <div key={award.title} className="pb-6 border-b border-[var(--border)] last:border-b-0">
                  <p className="text-[12.5px] text-[var(--accent-amber)] font-semibold tabular-nums">
                    {award.date}
                  </p>
                  <h3 className="mt-1 text-[16px] font-semibold text-[var(--ink)] leading-snug">
                    {award.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[var(--ink-muted)]">{award.issuer}</p>
                  <p className="mt-2 text-[13.5px] text-[var(--ink-secondary)] leading-relaxed">
                    {award.detail}
                  </p>
                </div>
              ))}
            </div>
            <a
              href={hrefFor('/about')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/about');
              }}
              className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--accent-primary)] hover:underline"
            >
              <span>Education, coursework & community</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 7. Straightforward Availability & Contact CTA */}
      <section className="container-editorial pt-16 sm:pt-20 pb-4">
        <div className="rounded-lg bg-[var(--surface-tint)] border border-[var(--border)] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[var(--accent-primary)]">
              Internship availability · March 2027
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-[34px] leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
              Available for a six-month internship in Malaysia
            </h2>
            <p className="mt-3 text-[15px] text-[var(--ink-secondary)] leading-relaxed">
              Interested in AI/ML Engineering, Generative AI, Software Engineering, Data Science, or Data Analytics roles—preferably in Kuala Lumpur, Penang, or Selangor.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={hrefFor('/contact')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--accent-primary)] text-white dark:text-[#0b1220] text-[14px] font-semibold hover:bg-[var(--accent-primary-hover)] transition-colors whitespace-nowrap"
            >
              <span>Contact & inquiry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={hrefFor('/cv')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/cv');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--surface)] border border-[var(--border-strong)] text-[var(--ink)] text-[14px] font-semibold hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap"
            >
              <span>Open printable CV</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

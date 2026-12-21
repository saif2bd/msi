import { ArrowLeft, Printer } from 'lucide-react';
import {
  AWARDS,
  COMMUNITY_ENGAGEMENT,
  EDUCATION,
  PROFESSIONAL_DEVELOPMENT,
  TEACHING_APPOINTMENTS,
} from '../data/experience';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { RESEARCH_ITEMS } from '../data/research';
import { SKILL_GROUPS } from '../data/skills';
import { hrefFor } from '../hooks/useHashRouter';

interface CVPageProps {
  navigate: (to: string) => void;
}

export function CVPage({ navigate }: CVPageProps) {
  const realFeaturedProjects = PROJECTS.filter(
    (p) => p.featured && (p.status === 'documented' || p.status === 'ongoing'),
  );
  const documentedPublications = RESEARCH_ITEMS.filter(
    (r) => r.status === 'published' || r.status === 'presented',
  );
  const documentedSkills = SKILL_GROUPS.filter((g) => g.id !== 'planned-stack');

  return (
    <div className="container-editorial py-10 sm:py-14">
      {/* Screen-only toolbar */}
      <div className="no-print mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <a
          href={hrefFor('/contact')}
          onClick={(e) => {
            e.preventDefault();
            navigate('/contact');
          }}
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Contact</span>
        </a>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--accent-primary)] text-white dark:text-[#0b1220] text-[14px] font-semibold hover:bg-[var(--accent-primary-hover)] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      <p className="no-print mb-6 p-4 rounded-md bg-[var(--surface-tint)] border border-[var(--border)] text-[13px] text-[var(--ink-secondary)] max-w-4xl">
        <strong className="text-[var(--ink)]">Review note: </strong>
        {PROFILE.cvNotice}
      </p>

      {/* Printable CV Sheet */}
      <div className="cv-sheet max-w-4xl bg-[var(--surface)] border border-[var(--border)] rounded-lg p-7 sm:p-11 space-y-8">
        {/* Header */}
        <header className="pb-5 border-b border-[var(--border-strong)]">
          <h1 className="font-display text-3xl sm:text-[34px] text-[var(--ink)] leading-tight">
            {PROFILE.fullName}
          </h1>
          <p className="mt-1 text-[15px] font-medium text-[var(--accent-primary)]">
            {PROFILE.positioning}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[var(--ink-secondary)]">
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${PROFILE.email}`} className="hover:underline">{PROFILE.email}</a>
            <span aria-hidden="true">·</span>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:underline">github.com/saif2bd</a>
            <span aria-hidden="true">·</span>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:underline">linkedin.com/in/mohammad-saiful-islam-msi</a>
          </div>
          <p className="mt-2 text-[13px] text-[var(--ink-muted)]">
            {PROFILE.availability} · Preferred: {PROFILE.preferredInternshipLocations}
          </p>
        </header>

        {/* Summary */}
        <section className="cv-section">
          <h2 className="text-[13px] font-bold tracking-[0.06em] uppercase text-[var(--ink)] border-b border-[var(--border)] pb-1.5 mb-3">
            Profile Summary
          </h2>
          <p className="text-[14px] text-[var(--ink-secondary)] leading-relaxed">{PROFILE.bioShort}</p>
        </section>

        {/* Education */}
        <section className="cv-section">
          <h2 className="text-[13px] font-bold tracking-[0.06em] uppercase text-[var(--ink)] border-b border-[var(--border)] pb-1.5 mb-3">
            Education
          </h2>
          <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
            <div>
              <p className="text-[15px] font-semibold text-[var(--ink)]">{EDUCATION.degree}</p>
              <p className="text-[14px] text-[var(--ink-secondary)]">{EDUCATION.institution}, {EDUCATION.location}</p>
            </div>
            <p className="text-[13px] text-[var(--ink-muted)] tabular-nums whitespace-nowrap">{EDUCATION.period}</p>
          </div>
          <ul className="mt-2 space-y-1 text-[13.5px] text-[var(--ink-secondary)] list-disc pl-5">
            <li>Standing: {EDUCATION.standing} · CGPA: {EDUCATION.cgpa}</li>
            <li>{EDUCATION.scholarship}</li>
            <li>Relevant coursework: {EDUCATION.coursework.join(', ')} ({EDUCATION.courseworkNote})</li>
          </ul>
        </section>

        {/* Publications & Conference */}
        <section className="cv-section">
          <h2 className="text-[13px] font-bold tracking-[0.06em] uppercase text-[var(--ink)] border-b border-[var(--border)] pb-1.5 mb-3">
            Publications & Conference Research
          </h2>
          <div className="space-y-4">
            {documentedPublications.map((item) => (
              <div key={item.id}>
                <p className="text-[14px] font-semibold text-[var(--ink)] leading-snug">{item.title}</p>
                <p className="mt-0.5 text-[13px] text-[var(--ink-secondary)]">
                  {item.authorRole} · {item.venue} · {item.date}
                </p>
                <p className="mt-0.5 text-[12.5px] font-mono-tech text-[var(--ink-muted)]">
                  {item.doi ? `DOI: ${item.doi}` : item.awardNote}
                </p>
              </div>
            ))}
            <p className="text-[13px] text-[var(--ink-muted)] italic">
              Ongoing manuscript (in preparation, simulation-only): Cloud-Based Paddy Irrigation Decision Support Using IoT and AI.
            </p>
          </div>
        </section>

        {/* Teaching Experience */}
        <section className="cv-section">
          <h2 className="text-[13px] font-bold tracking-[0.06em] uppercase text-[var(--ink)] border-b border-[var(--border)] pb-1.5 mb-3">
            Teaching Experience
          </h2>
          <div className="space-y-4">
            {TEACHING_APPOINTMENTS.map((ta) => (
              <div key={ta.course}>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <p className="text-[14.5px] font-semibold text-[var(--ink)]">
                    {ta.role} — {ta.course}
                  </p>
                  <p className="text-[13px] text-[var(--ink-muted)] tabular-nums whitespace-nowrap">{ta.period}</p>
                </div>
                <p className="text-[13px] text-[var(--ink-muted)]">{ta.institution} · Supervisor: {ta.supervisor}</p>
                <p className="mt-1 text-[13.5px] text-[var(--ink-secondary)]">{ta.responsibilities}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects (Real & Ongoing Only — excludes Demo and Planned) */}
        <section className="cv-section">
          <h2 className="text-[13px] font-bold tracking-[0.06em] uppercase text-[var(--ink)] border-b border-[var(--border)] pb-1.5 mb-3">
            Selected Projects (Documented & Ongoing)
          </h2>
          <div className="space-y-3.5">
            {realFeaturedProjects.map((project) => (
              <div key={project.id}>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <p className="text-[14px] font-semibold text-[var(--ink)]">
                    {project.shortTitle} ({project.statusLabel})
                  </p>
                  <p className="text-[12.5px] text-[var(--ink-muted)] tabular-nums whitespace-nowrap">{project.timeframe}</p>
                </div>
                <p className="text-[13px] text-[var(--ink-secondary)] leading-relaxed">{project.summary}</p>
                <p className="text-[12px] font-mono-tech text-[var(--ink-muted)]">
                  {project.stack.join(' · ')}
                  {project.links[0] ? ` · ${project.links[0].url}` : ''}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="cv-section">
          <h2 className="text-[13px] font-bold tracking-[0.06em] uppercase text-[var(--ink)] border-b border-[var(--border)] pb-1.5 mb-3">
            Technical Skills (By Evidence Level)
          </h2>
          <div className="space-y-2 text-[13.5px]">
            {documentedSkills.map((g) => (
              <p key={g.id} className="text-[var(--ink-secondary)]">
                <span className="font-semibold text-[var(--ink)]">{g.title} ({g.basis}): </span>
                {g.items.join(', ')}
              </p>
            ))}
          </div>
        </section>

        {/* Honors, Professional Development, Community, Languages */}
        <section className="cv-section grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h2 className="text-[13px] font-bold tracking-[0.06em] uppercase text-[var(--ink)] border-b border-[var(--border)] pb-1.5 mb-2.5">
              Honors & Awards
            </h2>
            <ul className="space-y-1.5 text-[13px] text-[var(--ink-secondary)]">
              {AWARDS.map((a) => (
                <li key={a.title}>
                  <span className="font-semibold text-[var(--ink)]">{a.title}</span> ({a.date})
                </li>
              ))}
            </ul>
            <h2 className="mt-5 text-[13px] font-bold tracking-[0.06em] uppercase text-[var(--ink)] border-b border-[var(--border)] pb-1.5 mb-2.5">
              Professional Development (In Progress)
            </h2>
            <ul className="space-y-1 text-[13px] text-[var(--ink-secondary)]">
              {PROFESSIONAL_DEVELOPMENT.map((p) => (
                <li key={p.title}>{p.title} — {p.provider}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[13px] font-bold tracking-[0.06em] uppercase text-[var(--ink)] border-b border-[var(--border)] pb-1.5 mb-2.5">
              Community Engagement
            </h2>
            <ul className="space-y-1.5 text-[13px] text-[var(--ink-secondary)]">
              {COMMUNITY_ENGAGEMENT.map((c) => (
                <li key={`${c.role}-${c.date}`}>
                  <span className="font-semibold text-[var(--ink)]">{c.role}</span>, {c.organization} ({c.date})
                </li>
              ))}
            </ul>
            <h2 className="mt-5 text-[13px] font-bold tracking-[0.06em] uppercase text-[var(--ink)] border-b border-[var(--border)] pb-1.5 mb-2.5">
              Languages
            </h2>
            <p className="text-[13px] text-[var(--ink-secondary)]">
              {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

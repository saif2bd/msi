import { ArrowRight } from 'lucide-react';
import {
  AWARDS,
  COMMUNITY_ENGAGEMENT,
  EDUCATION,
  PROFESSIONAL_DEVELOPMENT,
  TEACHING_APPOINTMENTS,
} from '../data/experience';
import { PROFILE } from '../data/profile';
import { SKILL_GROUPS } from '../data/skills';
import { hrefFor } from '../hooks/useHashRouter';
import { PortraitPlaceholder } from '../components/PortraitPlaceholder';

interface AboutPageProps {
  navigate: (to: string) => void;
}

export function AboutPage({ navigate }: AboutPageProps) {
  return (
    <div className="container-editorial py-12 sm:py-16 space-y-16">
      {/* Intro & Bio */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-8 flex flex-col justify-center">
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
            About
          </h1>
          <p className="mt-2 text-[16px] font-medium text-[var(--accent-primary)]">
            {PROFILE.positioning}
          </p>
          <div className="mt-5 space-y-4 text-[15.5px] text-[var(--ink-secondary)] leading-[1.7] max-w-[66ch]">
            {PROFILE.bioExtended.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 pt-6 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-6 text-[14px]">
            <div>
              <h2 className="text-[12.5px] font-semibold text-[var(--ink-muted)]">Target internship areas</h2>
              <ul className="mt-2 space-y-1 text-[var(--ink-secondary)]">
                {PROFILE.targetAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <div>
                <h2 className="text-[12.5px] font-semibold text-[var(--ink-muted)]">Location & availability</h2>
                <p className="mt-1 text-[var(--ink-secondary)]">{PROFILE.location}</p>
                <p className="mt-0.5 text-[var(--ink-secondary)]">{PROFILE.availability}</p>
                <p className="mt-0.5 text-[var(--ink-muted)] text-[13px]">
                  Preferred: {PROFILE.preferredInternshipLocations}
                </p>
              </div>
              <div>
                <h2 className="text-[12.5px] font-semibold text-[var(--ink-muted)]">Languages</h2>
                <ul className="mt-1 space-y-0.5 text-[var(--ink-secondary)]">
                  {PROFILE.languages.map((lang) => (
                    <li key={lang.name}>
                      <span className="font-medium text-[var(--ink)]">{lang.name}</span> — {lang.level}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <PortraitPlaceholder />
        </div>
      </section>

      {/* Teaching Experience */}
      <section className="pt-12 border-t border-[var(--border)]">
        <h2 className="font-display text-3xl text-[var(--ink)]">Teaching experience</h2>
        <p className="mt-2 text-[14.5px] text-[var(--ink-secondary)]">
          Undergraduate Teaching Assistant appointments supporting laboratory and tutorial courses under faculty supervision.
        </p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {TEACHING_APPOINTMENTS.map((ta) => (
            <article key={ta.course} className="p-6 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
              <p className="text-[13px] font-medium text-[var(--accent-primary)] tabular-nums">{ta.period}</p>
              <h3 className="mt-2 text-[18px] font-semibold text-[var(--ink)]">{ta.role} — {ta.course}</h3>
              <p className="mt-1 text-[13.5px] text-[var(--ink-muted)]">{ta.institution}</p>
              <p className="mt-1 text-[13px] text-[var(--ink-muted)]">Supervisor: {ta.supervisor}</p>
              <p className="mt-3 text-[14.5px] text-[var(--ink-secondary)] leading-relaxed">{ta.responsibilities}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Education & Coursework */}
      <section className="pt-12 border-t border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6">
          <h2 className="font-display text-3xl text-[var(--ink)]">Education</h2>
          <div className="mt-6 p-6 rounded-lg bg-[var(--surface)] border border-[var(--border)] space-y-3">
            <p className="text-[13px] font-medium text-[var(--accent-teal)] tabular-nums">{EDUCATION.period}</p>
            <h3 className="text-[19px] font-semibold text-[var(--ink)]">{EDUCATION.degree}</h3>
            <p className="text-[14.5px] text-[var(--ink-secondary)]">{EDUCATION.institution}, {EDUCATION.location}</p>
            <p className="text-[14px] text-[var(--ink-secondary)]">{EDUCATION.standing}</p>
            <p className="text-[14px] font-medium text-[var(--ink)] tabular-nums">CGPA: {EDUCATION.cgpa}</p>
            <p className="text-[13.5px] text-[var(--ink-muted)]">{EDUCATION.scholarship}</p>
            <div className="pt-4 border-t border-[var(--border)]">
              <h4 className="text-[13px] font-semibold text-[var(--ink)]">Relevant coursework</h4>
              <p className="mt-1.5 text-[14px] text-[var(--ink-secondary)] leading-relaxed">
                {EDUCATION.coursework.join(' · ')}
              </p>
              <p className="mt-2 text-[13px] font-medium text-[var(--accent-teal)]">{EDUCATION.courseworkNote}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-10">
          <div>
            <h2 className="font-display text-3xl text-[var(--ink)]">Honors & recognition</h2>
            <div className="mt-6 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
              {AWARDS.map((award) => (
                <div key={award.title} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15.5px] font-semibold text-[var(--ink)]">{award.title}</h3>
                    <span className="text-[12.5px] text-[var(--accent-amber)] font-medium tabular-nums">{award.date}</span>
                  </div>
                  <p className="text-[13px] text-[var(--ink-muted)]">{award.issuer}</p>
                  <p className="mt-1 text-[13.5px] text-[var(--ink-secondary)]">{award.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl text-[var(--ink)]">Professional development in progress</h2>
            <div className="mt-4 space-y-3">
              {PROFESSIONAL_DEVELOPMENT.map((course) => (
                <div key={course.title} className="p-4 rounded-md bg-[var(--surface-muted)] border border-[var(--border)]">
                  <p className="text-[15px] font-semibold text-[var(--ink)]">{course.title}</p>
                  <p className="text-[13px] text-[var(--ink-secondary)]">
                    {course.provider} · {course.status}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Technical Skills Matrix */}
      <section className="pt-12 border-t border-[var(--border)]">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl text-[var(--ink)]">Technical skills by evidence level</h2>
          <p className="mt-2 text-[14.5px] text-[var(--ink-secondary)]">
            No synthetic proficiency percentages or unverified years of experience are shown. Each grouping distinguishes documented use, research exposure, self-reported familiarity, and planned learning.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className={`p-6 rounded-lg bg-[var(--surface)] border flex flex-col ${
                group.accent === 'amber'
                  ? 'border-dashed border-[var(--border-strong)]'
                  : 'border-[var(--border)]'
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[17px] font-semibold text-[var(--ink)]">{group.title}</h3>
                <span className="text-[12px] font-semibold text-[var(--ink-muted)]">{group.basis}</span>
              </div>
              <p className="mt-2 text-[14px] text-[var(--ink-secondary)] leading-relaxed">{group.summary}</p>
              <p className="mt-4 pt-3 border-t border-[var(--border)] text-[13.5px] font-mono-tech text-[var(--ink)] leading-relaxed flex-1">
                {group.items.join(' · ')}
              </p>
              {group.evidenceRoute && group.evidenceLabel && (
                <a
                  href={hrefFor(group.evidenceRoute)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(group.evidenceRoute!);
                  }}
                  className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-semibold text-[var(--accent-primary)] hover:underline w-fit"
                >
                  <span>{group.evidenceLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Community Engagement */}
      <section className="pt-12 border-t border-[var(--border)]">
        <h2 className="font-display text-3xl text-[var(--ink)]">Community engagement</h2>
        <p className="mt-2 text-[14.5px] text-[var(--ink-secondary)]">
          Volunteer relief work and educational facilitation in Malaysia.
        </p>
        <ol className="mt-6 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {COMMUNITY_ENGAGEMENT.map((item) => (
            <li key={`${item.role}-${item.date}`} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
              <span className="sm:col-span-3 text-[13px] text-[var(--ink-muted)] tabular-nums">{item.date}</span>
              <span className="sm:col-span-4 text-[15px] font-semibold text-[var(--ink)]">{item.role}</span>
              <span className="sm:col-span-5 text-[14px] text-[var(--ink-secondary)]">{item.organization}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Search, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  REAL_PROJECT_COUNT,
  type ProjectCategory,
  type ProjectStatus,
} from '../data/projects';
import { hrefFor } from '../hooks/useHashRouter';
import { ProjectVisual } from '../components/ProjectVisual';
import { StatusText } from '../components/StatusText';

interface ProjectsPageProps {
  navigate: (to: string) => void;
}

type StatusFilter = 'all' | 'real' | ProjectStatus;

const STATUS_OPTIONS: Array<{ value: StatusFilter; label: string }> = [
  { value: 'all', label: 'All statuses' },
  { value: 'real', label: 'Documented & ongoing' },
  { value: 'documented', label: 'Documented' },
  { value: 'ongoing', label: 'Ongoing' },
  { value: 'planned', label: 'Planned' },
  { value: 'demo', label: 'Demo Project' },
];

const STATUS_ORDER: Record<ProjectStatus, number> = {
  documented: 0,
  ongoing: 1,
  planned: 2,
  demo: 3,
};

export function ProjectsPage({ navigate }: ProjectsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      if (selectedCategory !== 'All' && project.category !== selectedCategory) return false;
      if (selectedStatus === 'real' && project.status !== 'documented' && project.status !== 'ongoing') {
        return false;
      }
      if (
        selectedStatus !== 'all' &&
        selectedStatus !== 'real' &&
        project.status !== selectedStatus
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        project.title,
        project.shortTitle,
        project.summary,
        project.categoryLine,
        project.stack.join(' '),
        project.statusLabel,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    }).sort((a, b) => {
      // Actual/ongoing first, featured before archive, planned/demo last
      const statusDiff = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
      if (statusDiff !== 0) return statusDiff;
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });
  }, [query, selectedCategory, selectedStatus]);

  const hasFilters = selectedCategory !== 'All' || selectedStatus !== 'all' || query.trim() !== '';

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedStatus('all');
    setQuery('');
  };

  return (
    <div className="container-editorial py-12 sm:py-16">
      <div className="max-w-3xl">
        <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
          Projects
        </h1>
        <p className="mt-3 text-[15.5px] text-[var(--ink-secondary)] leading-relaxed">
          {REAL_PROJECT_COUNT} documented and ongoing real projects/repositories are listed first, followed by clearly labeled planned builds and two fictional Demo Projects used solely to test filtering and detail views.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-9 p-5 rounded-lg bg-[var(--surface)] border border-[var(--border)] space-y-5">
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
          {/* Search input */}
          <div className="relative flex-1 max-w-md">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <Search
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, stack, or keyword..."
              className="w-full min-h-[42px] pl-10 pr-9 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Status selector + reset */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label htmlFor="status-filter" className="text-[13px] font-medium text-[var(--ink-secondary)] whitespace-nowrap">
                Status
              </label>
              <select
                id="status-filter"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as StatusFilter)}
                className="min-h-[40px] px-3 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] text-[13.5px] text-[var(--ink)] cursor-pointer"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-md border border-[var(--border)] text-[13px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Category segmented buttons */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-[var(--border)]"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`px-3.5 py-1.5 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-primary)] text-white dark:text-[#0b1220]'
                    : 'bg-[var(--surface-muted)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--border)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count summary */}
      <div className="mt-6 mb-5 flex flex-wrap items-center justify-between gap-2 text-[13.5px] text-[var(--ink-muted)]">
        <p className="tabular-nums">
          Showing <span className="font-semibold text-[var(--ink)]">{filtered.length}</span>{' '}
          {filtered.length === 1 ? 'entry' : 'entries'}
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        </p>
        <p className="text-[12.5px]">
          Demo Projects and Planned items are excluded from real achievement counts ({REAL_PROJECT_COUNT} real/ongoing).
        </p>
      </div>

      {/* Project Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-12 text-center">
          <h2 className="font-display text-2xl text-[var(--ink)]">No matching projects found</h2>
          <p className="mt-2 text-[14.5px] text-[var(--ink-secondary)] max-w-md mx-auto">
            Try clearing your search query or switching back to all categories and statuses.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[var(--accent-primary)] text-white dark:text-[#0b1220] text-[13.5px] font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset all filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <article
              key={project.id}
              className={`flex flex-col p-5 rounded-lg bg-[var(--surface)] border transition-colors hover:border-[var(--border-strong)] ${
                project.status === 'demo' || project.status === 'planned'
                  ? 'border-dashed border-[var(--border-strong)]'
                  : 'border-[var(--border)]'
              }`}
            >
              <a
                href={hrefFor(`/projects/${project.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/projects/${project.slug}`);
                }}
                className="block"
                aria-label={`Open detail view for ${project.title}`}
              >
                <ProjectVisual kind={project.visualKind} aspect="card" />
              </a>

              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-[var(--ink-muted)]">
                <StatusText status={project.status} label={project.statusLabel} />
                <span aria-hidden="true">·</span>
                <span>{project.timeframe}</span>
              </div>

              <h2 className="mt-2 font-display text-[19px] leading-[1.28] text-[var(--ink)]">
                <a
                  href={hrefFor(`/projects/${project.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${project.slug}`);
                  }}
                  className="hover:text-[var(--accent-primary)] transition-colors"
                >
                  {project.status === 'demo' ? project.title : project.shortTitle}
                </a>
              </h2>

              <p className="mt-1 text-[12.5px] text-[var(--ink-muted)]">{project.category}</p>

              <p className="mt-2.5 text-[14px] text-[var(--ink-secondary)] leading-relaxed flex-1">
                {project.summary}
              </p>

              <div className="mt-5 pt-3.5 border-t border-[var(--border)] flex items-center justify-between gap-3">
                <span className="text-[11.5px] text-[var(--ink-muted)] font-mono-tech truncate">
                  {project.stack.slice(0, 3).join(' · ')}
                </span>
                <a
                  href={hrefFor(`/projects/${project.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${project.slug}`);
                  }}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

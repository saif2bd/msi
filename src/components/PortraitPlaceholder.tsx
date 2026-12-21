import { PROFILE } from '../data/profile';

export function PortraitPlaceholder() {
  return (
    <figure className="flex flex-col h-full">
      <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] lg:min-h-full bg-[var(--surface)] border border-[var(--border)] rounded-lg overflow-hidden flex flex-col justify-between p-6 sm:p-8">
        {/* Subtle architectural grid lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-60 dark:opacity-35"
          viewBox="0 0 360 420"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <pattern id="editorial-grid" width="36" height="36" patternUnits="userSpaceOnUse">
              <path
                d="M 36 0 L 0 0 0 36"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
                className="text-[var(--border)]"
              />
            </pattern>
          </defs>
          <rect width="360" height="420" fill="url(#editorial-grid)" />
          <circle
            cx="290"
            cy="95"
            r="96"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-[var(--accent-primary)] opacity-25"
          />
          <circle
            cx="72"
            cy="332"
            r="72"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-[var(--accent-teal)] opacity-25"
          />
        </svg>

        <div className="relative flex items-center justify-between text-[12px] text-[var(--ink-muted)]">
          <span>Portrait placeholder</span>
          <span className="font-mono-tech">Alor Setar, MY</span>
        </div>

        <div className="relative my-8 flex flex-col items-center text-center">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-[var(--border-strong)] bg-[var(--accent-cobalt-soft)] flex items-center justify-center">
            <span className="font-display text-4xl sm:text-[42px] font-medium tracking-[-0.03em] text-[var(--accent-primary)]">
              {PROFILE.initials}
            </span>
          </div>
          <p className="mt-5 font-display text-xl text-[var(--ink)]">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-[13px] text-[var(--ink-muted)] max-w-[240px]">
            Final-year Computer Science (Hons), Albukhary International University
          </p>
        </div>

        <div className="relative pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--ink-muted)]">
          <span>Replace with portrait photograph</span>
          <span className="tabular-nums text-[var(--ink-secondary)]">CGPA 3.92 / 4.00</span>
        </div>
      </div>
      <figcaption className="sr-only">
        Typographic monogram placeholder for Mohammad Saiful Islam until a portrait photograph is provided.
      </figcaption>
    </figure>
  );
}

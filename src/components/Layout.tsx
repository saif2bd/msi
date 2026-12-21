import { useEffect, useState, type ReactNode } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { hrefFor } from '../hooks/useHashRouter';
import type { ThemeMode } from '../hooks/useTheme';

interface LayoutProps {
  currentPath: string;
  navigate: (to: string) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  children: ReactNode;
}

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Research', path: '/research' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export function Layout({ currentPath, navigate, theme, toggleTheme, children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile drawer on route change or Escape key
  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isNavActive = (itemPath: string) => {
    if (itemPath === '/') return currentPath === '/';
    return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <a
        href="#main-content"
        onClick={(e) => {
          // The hash is used for routing, so move focus instead of following the link.
          e.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[var(--accent-primary)] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Strict 3-zone single-row header */}
      <header className="no-print sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur-sm border-b border-[var(--border)]">
        <div className="container-editorial h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single wordmark element */}
          <a
            href={hrefFor('/')}
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="font-display text-xl font-semibold tracking-[-0.02em] text-[var(--ink)] whitespace-nowrap shrink-0"
            aria-label="Mohammad Saiful Islam — Home"
          >
            MSI
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[14px] font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.path);
              return (
                <a
                  key={item.path}
                  href={hrefFor(item.path)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.path);
                  }}
                  data-active={active ? 'true' : 'false'}
                  aria-current={active ? 'page' : undefined}
                  className={`nav-link-underline whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[var(--accent-primary)] font-semibold'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary CV action (+ mobile menu trigger below md) */}
          <div className="flex items-center shrink-0">
            <a
              href={hrefFor('/cv')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/cv');
              }}
              aria-current={currentPath === '/cv' ? 'page' : undefined}
              className={`hidden md:inline-flex items-center justify-center px-4 py-2 rounded-md text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                currentPath === '/cv'
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-primary-hover)] dark:text-[#0b1220]'
              }`}
            >
              View CV
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden border-t border-[var(--border)] bg-[var(--surface)]"
          >
            <nav aria-label="Mobile navigation" className="container-editorial py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item.path);
                return (
                  <a
                    key={item.path}
                    href={hrefFor(item.path)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                      setMobileOpen(false);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`min-h-[44px] px-3 flex items-center rounded-md text-[15px] font-medium transition-colors ${
                      active
                        ? 'bg-[var(--accent-cobalt-soft)] text-[var(--accent-primary)] font-semibold'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="mt-3 pt-3 border-t border-[var(--border)] flex items-center justify-between gap-3">
                <a
                  href={hrefFor('/cv')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/cv');
                    setMobileOpen(false);
                  }}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-md bg-[var(--accent-primary)] text-white dark:text-[#0b1220] text-[14px] font-semibold px-4"
                >
                  View CV
                </a>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="min-h-[44px] px-3.5 rounded-md border border-[var(--border)] text-[var(--ink-secondary)] inline-flex items-center gap-2 text-[13px] font-medium whitespace-nowrap cursor-pointer"
                >
                  {theme === 'light' ? (
                    <>
                      <Moon className="w-4 h-4" aria-hidden="true" />
                      <span>Dark</span>
                    </>
                  ) : (
                    <>
                      <Sun className="w-4 h-4" aria-hidden="true" />
                      <span>Light</span>
                    </>
                  )}
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>

      <footer className="no-print mt-20 border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="container-editorial py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--border)]">
            <div className="md:col-span-5">
              <p className="font-display text-xl font-medium text-[var(--ink)]">
                {PROFILE.fullName}
              </p>
              <p className="mt-2 text-[14px] text-[var(--ink-secondary)] max-w-md leading-relaxed">
                {PROFILE.positioning}
              </p>
              <p className="mt-3 text-[13px] text-[var(--ink-muted)]">
                {PROFILE.location} · {PROFILE.availabilityShort}
              </p>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-[13px] font-semibold text-[var(--ink)] mb-3">Navigation</h2>
              <ul className="space-y-2 text-[14px] text-[var(--ink-secondary)]">
                {[...NAV_ITEMS, { label: 'Curriculum Vitae', path: '/cv' }].map((item) => (
                  <li key={item.path}>
                    <a
                      href={hrefFor(item.path)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(item.path);
                      }}
                      className="hover:text-[var(--accent-primary)] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-[13px] font-semibold text-[var(--ink)] mb-3">Direct Contact</h2>
              <ul className="space-y-2 text-[14px] text-[var(--ink-secondary)]">
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:text-[var(--accent-primary)] transition-colors break-all"
                  >
                    {PROFILE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--accent-primary)] transition-colors"
                  >
                    GitHub — github.com/saif2bd
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--accent-primary)] transition-colors"
                  >
                    LinkedIn — mohammad-saiful-islam-msi
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[var(--ink-muted)]">
            <p>
              © {new Date().getFullYear()} {PROFILE.fullName}.
            </p>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dark theme</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Light theme</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

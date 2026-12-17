import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROFILE, UI_COPY } from '../data/portfolioData';

const NAV_IDS = ['about', 'stack', 'projects', 'trajectory', 'contact'] as const;

export function Header() {
  const { locale, toggleLocale, theme, toggleTheme, t } = useApp();
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 160) {
        setActiveId('');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const navItems = [
    { id: 'about', label: t(UI_COPY.nav.about) },
    { id: 'stack', label: t(UI_COPY.nav.stack) },
    { id: 'projects', label: t(UI_COPY.nav.projects) },
    { id: 'trajectory', label: t(UI_COPY.nav.trajectory) },
    { id: 'contact', label: t(UI_COPY.nav.contact) },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[var(--bg)]/92 backdrop-blur-md border-b border-[var(--border)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-sm border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-xs font-semibold text-[var(--accent)] transition-transform duration-200 group-hover:scale-105">
            {PROFILE.monogram}
          </span>
          <span className="font-mono text-xs sm:text-sm tracking-tight text-[var(--text)]">
            vinicius<span className="text-[var(--accent)]">.</span>sena
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3.5 py-2 text-sm transition-colors duration-150 rounded-sm ${
                  isActive
                    ? 'text-[var(--text)] font-medium'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute bottom-1 left-3.5 right-3.5 h-px bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={locale === 'pt' ? 'Switch language to English' : 'Mudar idioma para Português'}
            className="h-8 px-2.5 rounded-sm border border-[var(--border)] bg-[var(--bg-elevated)] font-mono text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <span className={locale === 'pt' ? 'text-[var(--accent)]' : ''}>PT</span>
            <span className="mx-1 text-[var(--text-muted)]">/</span>
            <span className={locale === 'en' ? 'text-[var(--accent)]' : ''}>EN</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              locale === 'pt'
                ? theme === 'dark'
                  ? 'Ativar modo claro'
                  : 'Ativar modo escuro'
                : theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
            }
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              locale === 'pt'
                ? mobileOpen
                  ? 'Fechar menu'
                  : 'Abrir menu'
                : mobileOpen
                  ? 'Close menu'
                  : 'Open menu'
            }
            aria-expanded={mobileOpen}
            className="flex md:hidden h-8 w-8 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-4">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-2.5 px-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text)] border-b border-[var(--border)] last:border-b-0"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">0{idx + 1}</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

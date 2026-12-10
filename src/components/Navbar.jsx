import { useState } from 'react';
import { Moon, Sun, Globe, Menu, X } from 'lucide-react';

export default function Navbar({ lang, setLang, darkMode, setDarkMode, activeSection, t }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', href: '#home', label: t.nav.home },
    { id: 'about', href: '#about', label: t.nav.about },
    { id: 'experience', href: '#experience', label: t.nav.experience },
    { id: 'projects', href: '#projects', label: t.nav.projects },
    { id: 'contact', href: '#contact', label: t.nav.contact },
  ];

  const activeIdx = Math.max(
    0,
    navItems.findIndex((item) => item.id === activeSection)
  );
  const progressScale = (activeIdx + 1) / navItems.length;

  return (
    <header className="sticky top-0 z-50 px-4 pt-3">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between overflow-hidden rounded-2xl border-2 border-slate-900 bg-paper/95 px-4 py-2.5 shadow-sticker backdrop-blur-md dark:border-slate-600 dark:bg-paper-dark/95">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2 font-pixel text-base font-bold tracking-wider text-slate-900 dark:text-white"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border-2 border-slate-900 bg-sticker-yellow text-xs text-slate-900 shadow-stickerSm">
            N
          </span>
          <span>NAURA</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors duration-150 ${
                  isActive
                    ? 'border-slate-900 bg-sticker-yellow text-slate-900 shadow-stickerSm dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                    : 'border-transparent text-slate-700 hover:bg-blue-100 hover:text-blue-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-sky-300'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Toggles */}
        <div className="flex items-center gap-2">
          {/* Compact mobile section indicator */}
          <span className="shrink-0 whitespace-nowrap rounded-md border border-slate-300 bg-white/90 px-2 py-1 font-mono text-[10px] font-bold text-slate-700 md:hidden dark:border-slate-600 dark:bg-slate-800 dark:text-sky-300">
            0{activeIdx + 1}/0{navItems.length}
            <span className="hidden sm:inline"> · {navItems[activeIdx]?.label}</span>
          </span>

          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-slate-900 bg-white px-2.5 py-1.5 font-mono text-xs font-bold text-slate-900 shadow-stickerSm transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 dark:border-slate-500 dark:bg-slate-800 dark:text-slate-100"
          >
            <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle color theme"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-slate-900 bg-sticker-yellow text-slate-900 shadow-stickerSm transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 dark:border-slate-500 dark:bg-slate-800 dark:text-sticker-yellow"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-slate-900 bg-white text-slate-900 shadow-stickerSm md:hidden dark:border-slate-500 dark:bg-slate-800 dark:text-white"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* GPU-composited (transform: scaleX) Section Progress Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-slate-900/10 dark:bg-white/10"
        >
          <div
            style={{ transform: `scaleX(${progressScale})` }}
            className="h-full w-full origin-left bg-gradient-to-r from-blue-600 via-sticker-pink to-sticker-yellow transition-transform duration-300 ease-out will-change-transform"
          />
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border-2 border-slate-900 bg-paper p-3 shadow-sticker md:hidden dark:border-slate-600 dark:bg-paper-dark">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'border border-slate-900 bg-sticker-yellow text-slate-900 dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                      : 'text-slate-800 hover:bg-blue-100 dark:text-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

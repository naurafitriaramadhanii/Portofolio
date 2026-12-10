import { ChevronDown, ChevronUp } from 'lucide-react';

export default function SectionNavRail({ activeSection, t }) {
  const sections = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'experience', label: t.nav.experience },
    { id: 'projects', label: t.nav.projects },
    { id: 'contact', label: t.nav.contact },
  ];

  const currentIdx = Math.max(
    0,
    sections.findIndex((s) => s.id === activeSection)
  );

  const scrollToSection = (id) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleStep = (delta) => {
    const nextIdx = Math.min(sections.length - 1, Math.max(0, currentIdx + delta));
    scrollToSection(sections[nextIdx].id);
  };

  return (
    <aside
      aria-label="Section navigation"
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-2xl border-2 border-slate-900 bg-paper/95 p-2 shadow-sticker backdrop-blur-sm lg:flex xl:right-5 dark:border-slate-600 dark:bg-paper-dark/95"
    >
      <span className="font-mono text-[10px] font-extrabold text-blue-700 dark:text-sky-300">
        0{currentIdx + 1}/0{sections.length}
      </span>

      <button
        type="button"
        onClick={() => handleStep(-1)}
        disabled={currentIdx === 0}
        aria-label="Previous section"
        className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-[transform,opacity] duration-150 hover:scale-105 hover:border-slate-900 hover:bg-sticker-yellow hover:text-slate-900 disabled:opacity-35 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
      >
        <ChevronUp className="h-4 w-4" />
      </button>

      <div className="flex flex-col items-center gap-2.5 py-1">
        {sections.map((sec) => {
          const isActive = sec.id === activeSection;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              aria-label={sec.label}
              aria-current={isActive ? 'true' : undefined}
              className="group relative flex h-5 w-5 items-center justify-center"
            >
              {/* Fixed dimensions; animated strictly via transform & opacity for 60/120fps */}
              <span
                className={`block h-3 w-3 rounded-full border-2 border-slate-900 transition-[transform,opacity] duration-200 will-change-transform dark:border-slate-300 ${
                  isActive
                    ? 'scale-125 bg-sticker-pink opacity-100'
                    : 'scale-90 bg-white opacity-75 group-hover:scale-110 group-hover:bg-sticker-yellow group-hover:opacity-100 dark:bg-slate-700'
                }`}
              />
              <span className="pointer-events-none absolute right-8 translate-x-1 whitespace-nowrap rounded-lg border-2 border-slate-900 bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white opacity-0 shadow-stickerSm transition-[transform,opacity] duration-150 will-change-transform group-hover:translate-x-0 group-hover:opacity-100 dark:border-slate-500 dark:bg-slate-800">
                {sec.label}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => handleStep(1)}
        disabled={currentIdx === sections.length - 1}
        aria-label="Next section"
        className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-[transform,opacity] duration-150 hover:scale-105 hover:border-slate-900 hover:bg-sticker-yellow hover:text-slate-900 disabled:opacity-35 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
      >
        <ChevronDown className="h-4 w-4" />
      </button>
    </aside>
  );
}

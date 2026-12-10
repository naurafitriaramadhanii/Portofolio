import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  ExternalLink,
  Star,
} from 'lucide-react';
import { EXPERIENCE_CERTIFICATIONS } from '../data/experienceData';

const ACCENT_STYLES = {
  yellow: {
    stripBg: 'bg-sticker-yellow text-slate-950',
    pillBorder: 'border-sticker-yellow/70 text-sticker-yellow',
    subtitleText: 'text-sticker-yellow',
  },
  pink: {
    stripBg: 'bg-sticker-pink text-white',
    pillBorder: 'border-pink-400/70 text-pink-300',
    subtitleText: 'text-pink-300',
  },
  cyan: {
    stripBg: 'bg-sticker-cyan text-slate-950',
    pillBorder: 'border-sky-400/70 text-sky-300',
    subtitleText: 'text-sky-300',
  },
};

export default function ExperienceSection({ lang, t }) {
  const [filterType, setFilterType] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo(() => {
    if (filterType === 'all') return EXPERIENCE_CERTIFICATIONS;
    return EXPERIENCE_CERTIFICATIONS.filter((item) => item.type === filterType);
  }, [filterType]);

  const safeIndex = activeIndex < items.length ? activeIndex : 0;
  const activeItem = items[safeIndex] || items[0];

  const handleFilterChange = (nextFilter) => {
    setFilterType(nextFilter);
    setActiveIndex(0);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const certCount = EXPERIENCE_CERTIFICATIONS.filter((i) => i.type === 'certification').length;
  const expCount = EXPERIENCE_CERTIFICATIONS.filter((i) => i.type === 'experience').length;

  const filterButtons = [
    { key: 'all', label: `${t.experience.filters.all} (${EXPERIENCE_CERTIFICATIONS.length})` },
    { key: 'certification', label: `${t.experience.filters.certification} (${certCount})` },
    { key: 'experience', label: `${t.experience.filters.experience} (${expCount})` },
  ];

  const accent = ACCENT_STYLES[activeItem.accent] || ACCENT_STYLES.yellow;
  const cardNumber = String(safeIndex + 1).padStart(2, '0');
  const totalNumber = String(items.length).padStart(2, '0');

  return (
    <section id="experience" className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl border-2 border-slate-900 bg-graph-paper p-5 shadow-paper sm:p-8 md:p-10 dark:border-slate-500">
          {/* Header Row (matching reference layout) */}
          <div className="mb-7 flex flex-col justify-between gap-4 border-b-2 border-dashed border-slate-300 pb-6 lg:flex-row lg:items-end dark:border-slate-700">
            <div>
              <p className="font-mono text-xs font-bold tracking-widest text-blue-600 dark:text-sky-400">
                {t.experience.kicker}
              </p>
              <h2 className="pixel-shadow-blue mt-1.5 font-bitmap text-3xl font-bold tracking-wide text-blue-700 sm:text-4xl dark:text-sky-200">
                {t.experience.sectionTitle}
              </h2>
            </div>

            <div className="max-w-md">
              <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                {t.experience.subtitle}
              </p>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {filterButtons.map((btn) => {
              const isSelected = filterType === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => handleFilterChange(btn.key)}
                  className={`rounded-lg border-2 px-3 py-1.5 font-mono text-xs font-bold transition ${
                    isSelected
                      ? 'border-slate-900 bg-blue-600 text-white shadow-stickerSm dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          {/* Main 2-Column Interactive Card Deck */}
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
            {/* LEFT PANEL: EXPERIENCE_DECK.LOG */}
            <div className="overflow-hidden rounded-2xl border-2 border-slate-900 bg-white shadow-sticker lg:col-span-5 dark:border-slate-500 dark:bg-slate-900">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between bg-slate-950 px-4 py-2.5 text-white">
                <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider">
                  <span className="h-2.5 w-2.5 bg-sticker-yellow" />
                  <span>{t.experience.deckTitle}</span>
                </div>
                <span className="rounded bg-sticker-yellow px-2 py-0.5 font-mono text-[11px] font-extrabold text-slate-950">
                  {cardNumber} / {totalNumber}
                </span>
              </div>

              {/* Active Progress Bar */}
              <div className="flex items-center justify-between border-b-2 border-slate-900 bg-paper px-4 py-2 dark:border-slate-700 dark:bg-slate-800/80">
                <span className="font-mono text-[11px] font-bold tracking-wider text-slate-600 dark:text-slate-300">
                  {t.experience.activeCardLabel}
                </span>
                <div className="flex items-center gap-1">
                  {items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select item ${idx + 1}`}
                      className={`h-2.5 transition-all ${
                        idx === safeIndex
                          ? 'w-6 border border-slate-900 bg-blue-600 dark:border-sky-300 dark:bg-sky-400'
                          : 'w-2.5 border border-slate-400 bg-white hover:border-slate-900 dark:border-slate-600 dark:bg-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Scrollable Numbered Deck List */}
              <div className="max-h-[370px] divide-y-2 divide-slate-900/15 overflow-y-auto dark:divide-slate-700">
                {items.map((item, idx) => {
                  const isActive = idx === safeIndex;
                  const numLabel = String(idx + 1).padStart(2, '0');
                  const itemTitle = lang === 'id' ? item.titleId : item.titleEn;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`flex w-full items-start gap-3 px-4 py-3 text-left transition ${
                        isActive
                          ? 'bg-blue-600 text-white dark:bg-sky-500 dark:text-slate-950'
                          : 'bg-white text-slate-900 hover:bg-blue-50 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex shrink-0 items-center justify-center border px-1.5 py-0.5 font-mono text-[11px] font-bold ${
                          isActive
                            ? 'border-slate-900 bg-sticker-yellow text-slate-950'
                            : 'border-slate-400 bg-paper text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {numLabel}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p
                          className={`truncate font-mono text-[10px] font-bold uppercase tracking-wider ${
                            isActive
                              ? 'text-blue-100 dark:text-slate-900/80'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {item.organization} · {t.experience.typeBadge[item.type]}
                        </p>
                        <p className="mt-0.5 text-xs font-extrabold leading-snug sm:text-sm">
                          {itemTitle}
                        </p>
                      </div>

                      <ArrowRight
                        className={`mt-1 h-4 w-4 shrink-0 ${
                          isActive
                            ? 'text-sticker-yellow dark:text-slate-950'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Navigation Footer */}
              <div className="grid grid-cols-2 gap-2.5 border-t-2 border-slate-900 bg-paper p-3 dark:border-slate-700 dark:bg-slate-800/90">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-slate-900 bg-white px-3 py-2 font-mono text-xs font-bold text-slate-900 shadow-stickerSm transition hover:-translate-y-0.5 active:translate-y-0 dark:border-slate-500 dark:bg-slate-900 dark:text-slate-100"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{t.experience.prevBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-slate-900 bg-sticker-yellow px-3 py-2 font-mono text-xs font-extrabold text-slate-950 shadow-stickerSm transition hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>{t.experience.nextBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* RIGHT PANEL: Stacked Interactive Card */}
            <div className="relative pb-2 pr-3 sm:pr-5 lg:col-span-7">
              {/* Background Layered Deck Cards (matching reference stack effect) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-4 right-0 left-6 rounded-2xl border-2 border-slate-900 bg-sticker-yellow dark:border-slate-500"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-2 right-1.5 left-3 rounded-2xl border-2 border-slate-900 bg-blue-600 dark:border-slate-500 dark:bg-sky-500"
              />

              {/* Active Foreground Card (clickable to advance deck) */}
              <article
                role="button"
                tabIndex={0}
                onClick={handleNext}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleNext();
                  }
                }}
                aria-label={t.experience.clickHint}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border-2 border-slate-900 bg-white shadow-paper transition hover:-translate-y-0.5 dark:border-slate-500 dark:bg-slate-900"
              >
                {/* Window Header Bar */}
                <div className="flex items-center justify-between bg-slate-950 px-4 py-2.5 font-mono text-[11px] font-bold text-slate-200">
                  <span className="truncate text-sticker-yellow">{activeItem.logCode}</span>
                  <div className="flex shrink-0 items-center gap-3 text-slate-400">
                    <span className="text-sticker-yellow">
                      {cardNumber}/{totalNumber}
                    </span>
                    <span className="hidden tracking-widest sm:inline">_ □ ×</span>
                  </div>
                </div>

                {/* Graphic Split Banner (matching reference card artwork) */}
                <div className="p-4 sm:p-5">
                  <div className="flex overflow-hidden rounded-xl border-2 border-slate-900 dark:border-slate-600">
                    {/* Left Vertical Accent Strip */}
                    <div
                      className={`flex w-16 shrink-0 flex-col items-center justify-between border-r-2 border-slate-900 py-4 sm:w-20 ${accent.stripBg}`}
                    >
                      <span className="font-mono text-xs font-extrabold">{cardNumber}</span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-slate-900 bg-slate-950 text-sticker-yellow">
                        {activeItem.type === 'certification' ? (
                          <Award className="h-5 w-5" />
                        ) : (
                          <Star className="h-5 w-5 fill-current" />
                        )}
                      </div>
                      <span className="px-1 text-center font-mono text-[9px] font-extrabold uppercase tracking-wider">
                        {activeItem.shortCode}
                      </span>
                    </div>

                    {/* Right Dark Grid Banner */}
                    <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-slate-950 p-4 text-white sm:p-5">
                      {/* Subtle Watermark */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-2 right-2 select-none font-sans text-5xl font-black tracking-tight text-white/5 sm:text-6xl"
                      >
                        {activeItem.watermark}
                      </span>

                      {/* Top Org Badge + Type Dot */}
                      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${accent.pillBorder}`}
                        >
                          {activeItem.organization}
                        </span>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                          • {t.experience.typeBadge[activeItem.type]}
                        </span>
                      </div>

                      {/* Main Banner Headline */}
                      <div className="relative z-10 my-4">
                        <p className={`font-mono text-[10px] font-bold uppercase tracking-wider ${accent.subtitleText}`}>
                          {lang === 'id' ? activeItem.periodId : activeItem.periodEn}
                        </p>
                        <h3 className="mt-1 text-lg font-extrabold leading-tight tracking-tight text-white sm:text-2xl">
                          {lang === 'id' ? activeItem.titleId : activeItem.titleEn}
                        </h3>
                      </div>

                      {/* Bottom Role Tag Pill */}
                      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 bg-blue-600 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                          {activeItem.type === 'certification' ? (
                            <Award className="h-3 w-3" />
                          ) : (
                            <Briefcase className="h-3 w-3" />
                          )}
                          <span>{lang === 'id' ? activeItem.roleTagId : activeItem.roleTagEn}</span>
                        </span>
                        <span className="font-mono text-[10px] text-slate-400 transition group-hover:text-sticker-yellow">
                          {t.experience.clickHint}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Metadata Badges */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="bg-slate-900 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white dark:bg-slate-700">
                      {lang === 'id' ? activeItem.categoryBadgeId : activeItem.categoryBadgeEn}
                    </span>
                    <span className="border border-slate-300 bg-paper px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200">
                      {lang === 'id' ? activeItem.periodId : activeItem.periodEn}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h4 className="mt-3 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
                    {lang === 'id' ? activeItem.titleId : activeItem.titleEn}
                  </h4>
                  <p className="mt-0.5 text-xs font-semibold text-blue-700 dark:text-sky-300">
                    {activeItem.organization}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                    {lang === 'id' ? activeItem.descriptionId : activeItem.descriptionEn}
                  </p>

                  {/* Skills */}
                  {activeItem.skills?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {activeItem.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-slate-300 bg-paper px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Credential ID & External Link (if available) */}
                  {(activeItem.credentialId || activeItem.credentialUrl) && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-slate-300 pt-3.5 dark:border-slate-700">
                      {activeItem.credentialId && (
                        <p className="break-all font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="font-bold text-slate-700 dark:text-slate-200">
                            {t.experience.credentialLabel}:
                          </span>{' '}
                          {activeItem.credentialId}
                        </p>
                      )}
                      {activeItem.credentialUrl && (
                        <a
                          href={activeItem.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border-2 border-slate-900 bg-sticker-yellow px-3 py-1.5 text-xs font-bold text-slate-950 shadow-stickerSm transition hover:-translate-y-0.5"
                        >
                          <span>{t.experience.viewCredential}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

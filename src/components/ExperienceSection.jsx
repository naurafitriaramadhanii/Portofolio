import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  ExternalLink,
  Sparkles,
  Trophy,
  X,
  ZoomIn,
} from 'lucide-react';
import { CERTIFICATES, EXPERIENCES } from '../data/experienceData';

export default function ExperienceSection({ lang, t }) {
  const [selectedCert, setSelectedCert] = useState(null);
  const [expFilter, setExpFilter] = useState('all');

  useEffect(() => {
    if (!selectedCert) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  const filteredExperiences = useMemo(() => {
    if (expFilter === 'all') return EXPERIENCES;
    if (expFilter === 'ongoing') return EXPERIENCES.filter((e) => e.ongoing);
    return EXPERIENCES.filter((e) => e.group === expFilter);
  }, [expFilter]);

  const counts = {
    all: EXPERIENCES.length,
    ongoing: EXPERIENCES.filter((e) => e.ongoing).length,
    campus: EXPERIENCES.filter((e) => e.group === 'campus').length,
    organization: EXPERIENCES.filter((e) => e.group === 'organization').length,
  };

  const filterTabs = [
    { key: 'all', label: `${t.experience.filters.all} (${counts.all})` },
    { key: 'ongoing', label: `${t.experience.filters.ongoing} (${counts.ongoing})` },
    { key: 'campus', label: `${t.experience.filters.campus} (${counts.campus})` },
    { key: 'organization', label: `${t.experience.filters.organization} (${counts.organization})` },
  ];

  return (
    <section id="experience" className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-6xl space-y-12">
        {/* ============================================================
            PART 1: PINNED WASHI-TAPE CERTIFICATE GALLERY (3 Real Certs)
           ============================================================ */}
        <div className="bg-corkboard relative rounded-3xl border-4 border-cork-border p-5 shadow-paper sm:p-8 md:p-10 dark:border-cork-darkBorder">
          {/* Header Banner pinned on Corkboard */}
          <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border-2 border-slate-900 bg-paper/95 p-5 shadow-sticker md:flex-row md:items-center dark:border-slate-500 dark:bg-paper-dark/95">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900 bg-sticker-yellow px-3 py-0.5 font-mono text-[11px] font-bold tracking-wider text-slate-900">
                <Award className="h-3.5 w-3.5" />
                {t.experience.certKicker}
              </span>
              <h2 className="section-pixel-shadow mt-2 font-bitmap text-4xl font-normal leading-none tracking-wider text-blue-700 sm:text-5xl dark:text-sky-200">
                {t.experience.certTitle}
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
              {t.experience.certSubtitle}
            </p>
          </div>

          {/* 3-Column Framed Polaroid / Washi-Tape Certificate Cards */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {CERTIFICATES.map((cert, idx) => {
              const title = lang === 'id' ? cert.titleId : cert.titleEn;
              const subtitle = lang === 'id' ? cert.subtitleId : cert.subtitleEn;
              const issued = lang === 'id' ? cert.issuedId : cert.issuedEn;
              const description = lang === 'id' ? cert.descriptionId : cert.descriptionEn;
              const tiltClass =
                idx === 0 ? 'md:-rotate-1' : idx === 2 ? 'md:rotate-1' : 'md:translate-y-1';

              return (
                <article
                  key={cert.id}
                  className={`group relative flex flex-col rounded-2xl border-2 border-slate-900 bg-paper p-4 pt-6 shadow-paper transition duration-300 hover:-translate-y-1.5 hover:rotate-0 dark:border-slate-500 dark:bg-slate-900 ${tiltClass}`}
                >
                  {/* Translucent Washi Tape Strip at Top */}
                  <div
                    aria-hidden="true"
                    className={`absolute -top-3.5 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 border border-slate-900/40 shadow-sm ${cert.tapeColor}`}
                  />

                  {/* Framed Real Certificate Image */}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-slate-900 bg-slate-950 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-600"
                    aria-label={`${t.experience.zoomLabel}: ${title}`}
                  >
                    <img
                      src={cert.imagePath}
                      alt={title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-slate-950/0 transition duration-300 group-hover:bg-slate-950/40">
                      <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full border-2 border-slate-900 bg-sticker-yellow px-3 py-1 font-mono text-xs font-extrabold text-slate-950 opacity-0 shadow-stickerSm transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <ZoomIn className="h-3.5 w-3.5" />
                        <span>{t.experience.zoomLabel}</span>
                      </span>
                    </span>
                  </button>

                  {/* Issuer & Issued Date Row */}
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${cert.badgeColor}`}
                    >
                      {cert.issuer}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      <Calendar className="h-3 w-3" />
                      {issued}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-2.5 text-base font-extrabold leading-snug text-slate-900 dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] font-semibold text-blue-700 dark:text-sky-300">
                    {subtitle}
                  </p>

                  {/* Short Description */}
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {description}
                  </p>

                  {/* Skill Pills */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-slate-300 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer: Credential ID + Actions */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-slate-300 pt-3 dark:border-slate-700">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-1 rounded-lg border-2 border-slate-900 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-stickerSm transition hover:-translate-y-0.5 dark:border-slate-500 dark:bg-slate-800 dark:text-slate-100"
                    >
                      <ZoomIn className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                      <span>{t.experience.zoomLabel}</span>
                    </button>

                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border-2 border-slate-900 bg-sticker-yellow px-2.5 py-1 text-[11px] font-bold text-slate-950 shadow-stickerSm transition hover:-translate-y-0.5"
                      >
                        <span>{t.experience.openPdfLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                        ID {cert.credentialId}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            PART 2: SCRAPBOOK NOTEBOOK EXPERIENCE TIMELINE (7 Roles)
           ============================================================ */}
        <div
          id="experience-timeline"
          data-snap-sub
          className="relative rounded-3xl border-2 border-slate-900 bg-graph-paper p-5 shadow-paper sm:p-8 md:p-10 dark:border-slate-500"
        >
          {/* Decorative Spiral Binding Dots along Top */}
          <div
            aria-hidden="true"
            className="mb-6 hidden items-center justify-between px-4 sm:flex"
          >
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={i}
                className="h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-blueprint shadow-inner dark:border-slate-500"
              />
            ))}
          </div>

          {/* Section Heading + Filter Tabs */}
          <div className="mb-8 flex flex-col justify-between gap-5 border-b-2 border-dashed border-slate-300 pb-6 lg:flex-row lg:items-end dark:border-slate-700">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900 bg-sticker-pink px-3 py-0.5 font-mono text-[11px] font-bold tracking-wider text-white">
                <Briefcase className="h-3.5 w-3.5" />
                {t.experience.expKicker}
              </span>
              <h2 className="section-pixel-shadow mt-2 font-bitmap text-4xl font-normal leading-none tracking-wider text-blue-700 sm:text-5xl dark:text-sky-200">
                {t.experience.expTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                {t.experience.expSubtitle}
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {filterTabs.map((tab) => {
                const isActive = expFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setExpFilter(tab.key)}
                    className={`rounded-xl border-2 px-3 py-1.5 font-mono text-xs font-bold transition ${
                      isActive
                        ? 'border-slate-900 bg-blue-600 text-white shadow-stickerSm dark:border-sky-300 dark:bg-sky-500 dark:text-slate-950'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vertical Blueprint Timeline */}
          <div className="relative pl-6 sm:pl-9">
            {/* Dashed Vertical Rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2.5 top-2 w-0.5 border-l-2 border-dashed border-blue-500/70 sm:left-4 dark:border-sky-400/60"
            />

            <div className="space-y-6">
              {filteredExperiences.map((exp) => {
                const role = lang === 'id' ? exp.roleId : exp.roleEn;
                const period = lang === 'id' ? exp.periodId : exp.periodEn;
                const duration = lang === 'id' ? exp.durationId : exp.durationEn;
                const highlight = lang === 'id' ? exp.highlightId : exp.highlightEn;
                const description = lang === 'id' ? exp.descriptionId : exp.descriptionEn;

                return (
                  <article key={exp.id} className="relative">
                    {/* Timeline Pin Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-slate-900 shadow-stickerSm sm:-left-[28px] dark:border-slate-300 ${exp.dotColor}`}
                    />

                    {/* Lined Notebook Index Card */}
                    <div className="bg-lined-paper relative overflow-hidden rounded-2xl border-2 border-slate-900 shadow-sticker transition duration-200 hover:-translate-y-0.5 dark:border-slate-600">
                      {/* Colored Left Spine Accent */}
                      <div
                        aria-hidden="true"
                        className={`absolute inset-y-0 left-0 w-2 border-r-2 border-slate-900 dark:border-slate-600 ${exp.accentBar}`}
                      />

                      <div className="p-4 pl-6 sm:p-5 sm:pl-7">
                        {/* Top Metadata Row */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900 bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
                              <Calendar className="h-3 w-3 text-blue-600 dark:text-sky-400" />
                              {period}
                            </span>
                            <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              · {duration}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {exp.ongoing && (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600 bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/70 dark:text-emerald-200">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                                {t.experience.ongoingBadge}
                              </span>
                            )}
                            {highlight && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-slate-900 bg-sticker-yellow px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-slate-950">
                                <Trophy className="h-3 w-3" />
                                {highlight}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Role & Organization */}
                        <div className="mt-3">
                          <h3 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                            {role}
                          </h3>
                          <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 sm:text-sm dark:text-sky-300">
                            <Sparkles className="h-3.5 w-3.5 text-sticker-pink" />
                            <span>{exp.organization}</span>
                          </p>
                        </div>

                        {/* Description */}
                        <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
                          {description}
                        </p>

                        {/* Skill Tags */}
                        {exp.skills?.length > 0 && (
                          <div className="mt-3.5 flex flex-wrap gap-1.5">
                            {exp.skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-md border border-slate-300 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:border-slate-600 dark:bg-slate-800/90 dark:text-slate-200"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================
          FULL-SIZE CERTIFICATE LIGHTBOX MODAL
         ============================================================ */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'id' ? selectedCert.titleId : selectedCert.titleEn}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border-2 border-slate-900 bg-paper shadow-2xl dark:border-slate-500 dark:bg-slate-900"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b-2 border-slate-900 bg-white px-4 py-3 sm:px-6 dark:border-slate-700 dark:bg-slate-950">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                  {selectedCert.issuer} ·{' '}
                  {lang === 'id' ? selectedCert.issuedId : selectedCert.issuedEn}
                </p>
                <h3 className="truncate text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                  {lang === 'id' ? selectedCert.titleId : selectedCert.titleEn}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label={t.experience.closeLabel}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-slate-900 bg-sticker-pink text-white shadow-stickerSm transition hover:-translate-y-0.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Full Certificate Image */}
            <div className="bg-slate-950 p-3 sm:p-5">
              <img
                src={selectedCert.imagePath}
                alt={lang === 'id' ? selectedCert.titleId : selectedCert.titleEn}
                className="mx-auto max-h-[70vh] w-auto rounded-lg border border-white/15 object-contain"
              />
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-slate-900 bg-paper px-4 py-3 sm:px-6 dark:border-slate-700 dark:bg-slate-900">
              <p className="break-all font-mono text-xs text-slate-600 dark:text-slate-300">
                <span className="font-bold text-slate-900 dark:text-white">
                  {t.experience.credentialLabel}:
                </span>{' '}
                {selectedCert.credentialId}
              </p>

              {selectedCert.credentialUrl && (
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-900 bg-sticker-yellow px-4 py-2 text-xs font-bold text-slate-950 shadow-stickerSm transition hover:-translate-y-0.5"
                >
                  <span>{t.experience.openPdfLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

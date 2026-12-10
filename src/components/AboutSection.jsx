import { useState } from 'react';
import { GraduationCap, FolderHeart, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function AboutSection({ lang, t }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="px-4 py-10 md:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Corkboard / Wood Desk Frame (matching reference) */}
        <div className="bg-corkboard relative rounded-3xl border-4 border-cork-border p-4 shadow-paper sm:p-7 md:p-9 dark:border-cork-darkBorder">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* LEFT COLUMN: Yellow Lanyard ID Card + Torn Education Note */}
            <div className="flex flex-col items-center lg:col-span-4">
              {/* Lanyard Strap */}
              <div className="h-6 w-7 rounded-t-md border-2 border-b-0 border-slate-900 bg-sticker-yellow" />
              <div className="z-10 -mt-1 mb-[-10px] h-4 w-12 rounded-full border-2 border-slate-900 bg-slate-200" />

              {/* ID Card Holder */}
              <div className="relative w-full max-w-[270px] -rotate-1 rounded-2xl border-2 border-slate-900 bg-sticker-yellow p-3.5 shadow-sticker transition duration-300 hover:rotate-0">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="font-mono text-[11px] font-bold tracking-widest text-slate-900">
                    ID CARD
                  </span>
                  <Sparkles className="h-4 w-4 text-sticker-pink" />
                </div>

                {/* Photo Slot */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border-2 border-slate-900 bg-paper dark:bg-slate-800">
                  {!imgFailed ? (
                    <img
                      src={PROFILE.avatarPath}
                      alt={PROFILE.name}
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-paper to-amber-50 p-4 text-center dark:from-slate-800 dark:via-slate-900 dark:to-slate-800">
                      <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full border-2 border-slate-900 bg-sticker-yellow font-pixel text-2xl font-bold text-slate-900 shadow-stickerSm">
                        NFR
                      </div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {t.about.photoPlaceholderTitle}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {t.about.photoPlaceholderHint}
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom ID Strip */}
                <div className="mt-2.5 flex items-center justify-between rounded-lg border-2 border-slate-900 bg-white px-2.5 py-1.5">
                  <span className="font-pixel text-[10px] font-bold text-blue-700">
                    {t.about.idRole}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-slate-600">
                    {t.about.idCampus}
                  </span>
                </div>
              </div>

              {/* Overlapping Torn Lined Education Note */}
              <div className="bg-lined-paper relative z-20 -mt-4 w-full max-w-[290px] rotate-1 rounded-xl border-2 border-slate-900 p-4 shadow-sticker dark:border-slate-500">
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-slate-900 bg-sticker-pink px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {t.about.educationHeading}
                  </span>
                </div>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {PROFILE.education.institution}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-blue-700 dark:text-sky-300">
                  {lang === 'id' ? PROFILE.education.degreeId : PROFILE.education.degreeEn}
                </p>
                <p className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                  {lang === 'id' ? PROFILE.education.statusId : PROFILE.education.statusEn}
                </p>
              </div>
            </div>

            {/* RIGHT COLUMN: Graph-Paper Notebook Sheet */}
            <div className="relative rounded-2xl border-2 border-slate-900 bg-graph-paper p-6 shadow-paper sm:p-8 lg:col-span-8 dark:border-slate-500">
              {/* Decorative Folder Sticker Top-Right */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-4 hidden rotate-6 rounded-xl border-2 border-slate-900 bg-sticker-yellow p-2 shadow-stickerSm sm:block"
              >
                <FolderHeart className="h-6 w-6 text-slate-900" />
              </div>

              {/* Section Header */}
              <div className="mb-5 flex flex-wrap items-center gap-3 border-b-2 border-dashed border-slate-300 pb-4 dark:border-slate-700">
                <h2 className="section-pixel-shadow font-bitmap text-4xl font-normal tracking-wider text-blue-700 sm:text-5xl dark:text-sky-200">
                  {t.about.sectionTitle}
                </h2>
                <span className="rounded-full border border-slate-900 bg-white px-3 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200">
                  {PROFILE.name}
                </span>
              </div>

              {/* Bio Paragraphs */}
              <div className="mb-7 space-y-3">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sticker-pink">
                  ▸ {t.about.bioHeading}
                </h3>
                {t.about.bioParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-200"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Technical Skills & Tools */}
              <div>
                <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-sticker-pink">
                  ▸ {t.about.skillsHeading}
                </h3>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {PROFILE.skillGroups.map((group) => (
                    <div
                      key={group.id}
                      className="rounded-xl border border-slate-300 bg-white/80 p-3.5 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/60"
                    >
                      <p className="mb-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                        {lang === 'id' ? group.labelId : group.labelEn}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${group.color}`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

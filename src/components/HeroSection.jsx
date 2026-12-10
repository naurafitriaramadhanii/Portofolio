import { ArrowDownRight, FolderOpen, Mail, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection({ t }) {
  return (
    <section id="home" className="relative overflow-hidden px-4 pb-14 pt-10 md:pb-20 md:pt-14">
      <div className="mx-auto max-w-5xl">
        {/* Main Torn Paper Sheet */}
        <div className="relative mx-auto rounded-2xl border-2 border-slate-900 bg-graph-paper px-6 pb-10 pt-12 shadow-paper sm:px-10 md:px-14 md:pt-14 dark:border-slate-500">
          {/* Top Pink Binder Clip */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2">
            <div className="flex flex-col items-center">
              <div className="h-4 w-10 rounded-t-full border-2 border-slate-900 bg-transparent" />
              <div className="h-6 w-16 rounded-md border-2 border-slate-900 bg-sticker-pink shadow-stickerSm" />
            </div>
          </div>

          {/* Decorative Floating Stationery Accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-4 top-10 hidden -rotate-12 rounded-xl border-2 border-slate-900 bg-sticker-yellow p-2.5 shadow-sticker sm:block"
          >
            <FolderOpen className="h-7 w-7 text-slate-900" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 bottom-10 hidden rotate-12 rounded-xl border-2 border-slate-900 bg-white p-2 shadow-sticker sm:block dark:bg-slate-800"
          >
            <svg viewBox="0 0 36 36" className="h-8 w-8">
              <path
                d="M6 4 L29 17 L18 20 L14 31 Z"
                fill="#FACC15"
                stroke="#0F172A"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Kicker + Year Sticker */}
          <div className="mb-5 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900 bg-white px-3.5 py-1 font-mono text-xs font-bold tracking-wider text-slate-900 shadow-stickerSm dark:border-slate-500 dark:bg-slate-800 dark:text-sky-300">
              <Sparkles className="h-3.5 w-3.5 text-sticker-pink" />
              {t.hero.kicker}
            </span>
            <span className="-rotate-3 rounded-lg border-2 border-slate-900 bg-sticker-pink px-3 py-1 font-pixel text-xs font-bold text-white shadow-stickerSm">
              {t.hero.stickerYear}
            </span>
          </div>

          {/* Selection Bounding Box around Pixel Title (matching reference) */}
          <div className="relative mx-auto mb-6 max-w-fit border-2 border-dashed border-blue-600 px-5 py-3 sm:px-9 sm:py-4 dark:border-sky-400">
            {/* 4 Corner Handles */}
            <span className="absolute -left-1.5 -top-1.5 h-3 w-3 border-2 border-blue-600 bg-white dark:border-sky-400" />
            <span className="absolute -right-1.5 -top-1.5 h-3 w-3 border-2 border-blue-600 bg-white dark:border-sky-400" />
            <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-2 border-blue-600 bg-white dark:border-sky-400" />
            <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-2 border-blue-600 bg-white dark:border-sky-400" />

            <h1 className="pixel-shadow-blue text-center font-pixel text-4xl font-bold tracking-wider text-blue-600 sm:text-6xl md:text-7xl dark:text-sky-300">
              PORTFOLIO
            </h1>
          </div>

          {/* Name & Headline */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
              {PROFILE.name}
            </p>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {t.hero.headline}
            </p>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-900 bg-sticker-yellow px-5 py-2.5 text-sm font-bold text-slate-900 shadow-sticker transition hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-900 bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sticker transition hover:-translate-y-0.5 active:translate-y-0 dark:border-slate-500 dark:bg-sky-500 dark:text-slate-950"
              >
                <Mail className="h-4 w-4" />
                <span>{t.hero.ctaContact}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Blueprint Pill Strip (from reference) */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {t.hero.pills.map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-white/40 bg-blue-900/45 px-3.5 py-1 font-mono text-xs font-medium text-white backdrop-blur-sm dark:border-sky-400/30 dark:bg-slate-900/70 dark:text-sky-200"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

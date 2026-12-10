import { PROFILE } from '../data/portfolioData';

export default function Footer({ t }) {
  return (
    <footer className="px-4 pb-10 pt-4 text-center">
      <div className="mx-auto max-w-5xl rounded-2xl border border-white/30 bg-blue-950/40 px-6 py-5 text-xs text-blue-100 backdrop-blur-sm dark:border-sky-400/20 dark:bg-slate-950/60 dark:text-slate-300">
        <p className="font-bold text-white">
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
        <p className="mt-1">{t.footer.builtWith}</p>
        <p className="mt-0.5 font-mono text-[11px] text-blue-200/80 dark:text-slate-400">
          {t.footer.autoSyncNote}
        </p>
      </div>
    </footer>
  );
}

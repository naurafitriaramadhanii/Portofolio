import { ExternalLink, Star, GitFork, Calendar } from 'lucide-react';

function ProjectBlueprintCover({ visualType, language }) {
  return (
    <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg border-2 border-slate-900 bg-blueprint p-3 dark:border-slate-600">
      <span className="absolute right-2 top-2 rounded border border-white/50 bg-slate-900/60 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
        {language}
      </span>

      {visualType === 'chart' && (
        <svg viewBox="0 0 180 80" className="h-20 w-44">
          <line x1="15" y1="68" x2="165" y2="68" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" />
          <rect x="26" y="42" width="16" height="24" rx="2" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="52" y="28" width="16" height="38" rx="2" fill="#EC4899" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="78" y="34" width="16" height="32" rx="2" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="104" y="18" width="16" height="48" rx="2" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="130" y="24" width="16" height="42" rx="2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <path
            d="M34 38 L60 22 L86 28 L112 12 L138 18"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="4 3"
          />
        </svg>
      )}

      {visualType === 'nodes' && (
        <svg viewBox="0 0 180 80" className="h-20 w-44">
          <line x1="90" y1="18" x2="48" y2="44" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="90" y1="18" x2="132" y2="44" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="48" y1="44" x2="28" y2="66" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="48" y1="44" x2="68" y2="66" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="132" y1="44" x2="112" y2="66" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="132" y1="44" x2="152" y2="66" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="90" cy="18" r="9" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
          <circle cx="48" cy="44" r="8" fill="#EC4899" stroke="#0F172A" strokeWidth="2" />
          <circle cx="132" cy="44" r="8" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
          <circle cx="28" cy="66" r="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="68" cy="66" r="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="112" cy="66" r="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="152" cy="66" r="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
        </svg>
      )}

      {visualType === 'matrix' && (
        <svg viewBox="0 0 180 80" className="h-20 w-44">
          <rect x="26" y="14" width="128" height="52" rx="6" fill="#0F172A" fillOpacity="0.45" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="42" y="34" fill="#FACC15" fontSize="11" fontFamily="monospace" fontWeight="bold">
            m^e mod n
          </text>
          <text x="42" y="54" fill="#38BDF8" fontSize="11" fontFamily="monospace" fontWeight="bold">
            c^d ≡ m (RSA)
          </text>
          <circle cx="136" cy="40" r="10" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M132 40 L135 43 L141 37" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      )}

      {visualType === 'blueprint' && (
        <svg viewBox="0 0 180 80" className="h-20 w-44">
          <rect x="24" y="12" width="132" height="56" rx="5" fill="#FAF7F0" stroke="#0F172A" strokeWidth="2" />
          <rect x="34" y="20" width="52" height="10" rx="2" fill="#2563EB" />
          <rect x="94" y="20" width="22" height="10" rx="2" fill="#EC4899" />
          <rect x="34" y="36" width="112" height="6" rx="2" fill="#CBD5E1" />
          <rect x="34" y="47" width="84" height="6" rx="2" fill="#CBD5E1" />
          <rect x="124" y="45" width="22" height="14" rx="3" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
}

export default function ProjectCard({ project, index, lang, t }) {
  const cardNumber = String(index + 1).padStart(2, '0');
  const description = lang === 'id' ? project.descriptionId : project.descriptionEn;
  const formattedDate = project.updatedAt
    ? new Date(project.updatedAt).toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', {
        year: 'numeric',
        month: 'short',
      })
    : null;

  const tiltClass = index % 2 === 0 ? 'md:-rotate-1' : 'md:rotate-1';

  return (
    <article
      className={`group relative flex flex-col rounded-2xl border-2 border-slate-900 bg-graph-paper p-4 pt-6 shadow-paper transition duration-300 hover:-translate-y-1.5 hover:rotate-0 dark:border-slate-500 ${tiltClass}`}
    >
      {/* Top Pink Binder Clip (matching reference cards) */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
        <div className="mx-auto h-2.5 w-7 rounded-t-full border-2 border-slate-900 bg-transparent" />
        <div className="h-4 w-12 rounded border-2 border-slate-900 bg-sticker-pink shadow-stickerSm" />
      </div>

      {/* Blueprint Thumbnail */}
      <ProjectBlueprintCover visualType={project.visualType} language={project.language} />

      {/* Index & Title */}
      <div className="mt-4 flex items-start justify-between gap-2">
        <div>
          <span className="font-pixel text-xl font-bold text-blue-600 dark:text-sky-400">
            {cardNumber}
          </span>
          <h3 className="mt-0.5 text-base font-extrabold leading-snug text-slate-900 dark:text-white">
            {project.displayName}
          </h3>
          <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            {project.name}
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
        {description}
      </p>

      {/* Tags */}
      {project.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-slate-300 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Meta & Action */}
      <div className="mt-4 flex items-center justify-between border-t border-dashed border-slate-300 pt-3 dark:border-slate-700">
        <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1" title="Stars">
            <Star className="h-3.5 w-3.5 text-amber-500" />
            {project.stars}
          </span>
          <span className="inline-flex items-center gap-1" title="Forks">
            <GitFork className="h-3.5 w-3.5 text-blue-500" />
            {project.forks}
          </span>
          {formattedDate && (
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formattedDate}
            </span>
          )}
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border-2 border-slate-900 bg-sticker-yellow px-3 py-1.5 text-xs font-bold text-slate-900 shadow-stickerSm transition group-hover:bg-amber-300"
        >
          <span>{t.projects.viewRepo}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}

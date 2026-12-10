import { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Search, X, ChevronsRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { fetchGitHubProjects } from '../services/github';
import ProjectCard from './ProjectCard';

export default function ProjectsSection({ lang, t }) {
  const [projects, setProjects] = useState([]);
  const [syncSource, setSyncSource] = useState('loading');
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const loadProjects = async (forceRefresh = false) => {
    setLoading(true);
    const result = await fetchGitHubProjects(PROFILE.githubUsername, { forceRefresh });
    setProjects(result.projects);
    setSyncSource(result.source);
    setLoading(false);
  };

  useEffect(() => {
    loadProjects(false);
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      const searchable = [
        project.name,
        project.displayName,
        project.descriptionEn,
        project.descriptionId,
        project.language,
        ...project.tags,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(q);
    });
  }, [projects, searchQuery, activeCategory]);

  const categories = [
    { key: 'all', label: t.projects.filters.all },
    { key: 'data', label: t.projects.filters.data },
    { key: 'algorithms', label: t.projects.filters.algorithms },
    { key: 'web', label: t.projects.filters.web },
  ];

  const syncLabel = loading
    ? t.projects.syncing
    : syncSource === 'live'
      ? t.projects.syncLive
      : syncSource === 'cached'
        ? t.projects.syncCached
        : t.projects.syncFallback;

  return (
    <section id="projects" className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Header Row (CONTENTS >>>>) */}
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="pixel-shadow font-bitmap text-4xl font-normal tracking-wider text-white sm:text-5xl">
                {t.projects.sectionTitle}
              </h2>
              <ChevronsRight className="h-8 w-8 text-sticker-yellow" strokeWidth={3} />
            </div>
            <p className="mt-1.5 text-sm text-blue-100 dark:text-slate-300">
              {t.projects.subtitle}
            </p>
          </div>

          {/* Live Sync Indicator + Refresh Button */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-slate-900 bg-white px-3 py-1 font-mono text-xs font-semibold text-slate-900 shadow-stickerSm dark:border-slate-500 dark:bg-slate-800 dark:text-slate-100">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  syncSource === 'live'
                    ? 'bg-emerald-500'
                    : syncSource === 'cached'
                      ? 'bg-sky-500'
                      : 'bg-amber-500'
                }`}
              />
              {syncLabel}
            </span>

            <button
              type="button"
              onClick={() => loadProjects(true)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900 bg-sticker-yellow px-3 py-1 font-mono text-xs font-bold text-slate-900 shadow-stickerSm transition hover:-translate-y-0.5 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{t.projects.refreshBtn}</span>
            </button>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="mb-10 flex flex-col gap-4 rounded-2xl border-2 border-slate-900 bg-paper/95 p-4 shadow-sticker lg:flex-row lg:items-center lg:justify-between dark:border-slate-500 dark:bg-paper-dark/95">
          {/* Search Bar */}
          <div className="relative flex-1 lg:max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.projects.searchPlaceholder}
              className="w-full rounded-xl border-2 border-slate-300 bg-white py-2 pl-9 pr-9 text-sm text-slate-900 outline-none transition focus:border-blue-600 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:border-sky-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`rounded-lg border-2 px-3 py-1.5 text-xs font-bold transition ${
                    isActive
                      ? 'border-slate-900 bg-sticker-pink text-white shadow-stickerSm'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Repository Count */}
        <p className="mb-6 font-mono text-xs font-semibold text-blue-100 dark:text-slate-300">
          {filteredProjects.length}{' '}
          {filteredProjects.length === 1
            ? t.projects.countLabelSingular
            : t.projects.countLabelPlural}
        </p>

        {/* Pinned Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                lang={lang}
                t={t}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-slate-900 bg-paper p-8 text-center shadow-paper dark:border-slate-500 dark:bg-paper-dark">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {t.projects.noResults}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 rounded-xl border-2 border-slate-900 bg-sticker-yellow px-4 py-2 text-xs font-bold text-slate-900 shadow-stickerSm"
            >
              {t.projects.resetFilter}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

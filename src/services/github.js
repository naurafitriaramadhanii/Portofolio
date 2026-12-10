import {
  FALLBACK_REPOS,
  PROJECT_OVERRIDES,
  inferCategory,
  inferVisualType,
} from '../data/projectsConfig';

const CACHE_KEY = 'nfr_github_repos_cache_v1';
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

function normalizeRepos(rawRepos) {
  return rawRepos
    .filter((repo) => !repo.fork)
    .map((repo) => {
      const override = PROJECT_OVERRIDES[repo.name] || {};
      const category = inferCategory(repo);
      const visualType = inferVisualType(repo, category);

      const mergedTags = Array.from(
        new Set([
          ...(repo.language ? [repo.language] : []),
          ...(Array.isArray(repo.topics) ? repo.topics : []),
          ...(Array.isArray(override.tags) ? override.tags : []),
        ])
      ).slice(0, 5);

      return {
        id: repo.id || repo.name,
        name: repo.name,
        displayName: override.displayName || repo.name.replace(/[-_]+/g, ' '),
        url: repo.html_url,
        homepage: repo.homepage || '',
        githubDescription: repo.description || '',
        descriptionEn:
          repo.description ||
          override.descriptionEn ||
          'Public repository from GitHub (@naurafitriaramadhanii).',
        descriptionId:
          override.descriptionId ||
          repo.description ||
          'Repositori publik dari GitHub (@naurafitriaramadhanii).',
        language: repo.language || 'Code',
        stars: repo.stargazers_count ?? 0,
        forks: repo.forks_count ?? 0,
        updatedAt: repo.updated_at,
        category,
        visualType,
        tags: mergedTags,
      };
    });
}

export async function fetchGitHubProjects(username, { forceRefresh = false } = {}) {
  if (!forceRefresh) {
    try {
      const cachedRaw = localStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw);
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
          return {
            projects: normalizeRepos(parsed.repos),
            source: 'cached',
            syncedAt: new Date(parsed.timestamp).toISOString(),
          };
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub API responded with ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('No repositories returned from GitHub API');
    }

    try {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ timestamp: Date.now(), repos: data })
      );
    } catch {
      // Ignore storage quota errors
    }

    return {
      projects: normalizeRepos(data),
      source: 'live',
      syncedAt: new Date().toISOString(),
    };
  } catch {
    return {
      projects: normalizeRepos(FALLBACK_REPOS),
      source: 'fallback',
      syncedAt: null,
    };
  }
}

/**
 * Optional custom enrichment & offline fallback for Naura's GitHub repositories.
 * Any NEW public repository added to GitHub (@naurafitriaramadhanii) will appear
 * automatically via the live GitHub API sync without needing edits here.
 */

export const PROJECT_OVERRIDES = {
  'Wafiq_028_Naura_037-FinalProject-TSDW': {
    displayName: 'Final Project — TSDW',
    category: 'data',
    visualType: 'chart',
    descriptionEn:
      'Collaborative final project repository for the TSDW course in the Data Science undergraduate program at ITS.',
    descriptionId:
      'Repositori proyek akhir kolaboratif untuk mata kuliah TSDW pada program studi S1 Sains Data ITS.',
    tags: ['Data Science', 'Academic Project', 'TSDW'],
  },
  'Data-Structures-and-Algorithms': {
    displayName: 'Data Structures & Algorithms',
    category: 'algorithms',
    visualType: 'nodes',
    descriptionEn:
      'Implementations and exercises covering fundamental data structures and algorithmic problem-solving.',
    descriptionId:
      'Implementasi dan latihan mengenai struktur data fundamental serta pemecahan masalah algoritmik.',
    tags: ['Data Structures', 'Algorithms', 'Problem Solving'],
  },
  'Algorithm-RSA': {
    displayName: 'RSA Cryptography Algorithm',
    category: 'algorithms',
    visualType: 'matrix',
    descriptionEn:
      'Implementation and exploration of the RSA asymmetric encryption algorithm and modular arithmetic concepts.',
    descriptionId:
      'Implementasi dan eksplorasi algoritma enkripsi asimetris RSA beserta konsep aritmetika modular.',
    tags: ['Cryptography', 'RSA', 'Algorithm'],
  },
  Portofolio: {
    displayName: 'Personal Portfolio Website',
    category: 'web',
    visualType: 'blueprint',
    descriptionEn:
      'This scrapbook & blueprint-inspired portfolio built with Vite, React, Tailwind CSS, and live GitHub API sync.',
    descriptionId:
      'Website portofolio bergaya scrapbook & blueprint ini yang dibangun dengan Vite, React, Tailwind CSS, dan sinkronisasi GitHub API.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
  },
};

export const FALLBACK_REPOS = [
  {
    id: 1,
    name: 'Wafiq_028_Naura_037-FinalProject-TSDW',
    html_url: 'https://github.com/naurafitriaramadhanii/Wafiq_028_Naura_037-FinalProject-TSDW',
    description: null,
    language: 'Python',
    topics: ['data-science', 'tsdw'],
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
    fork: false,
  },
  {
    id: 2,
    name: 'Data-Structures-and-Algorithms',
    html_url: 'https://github.com/naurafitriaramadhanii/Data-Structures-and-Algorithms',
    description: null,
    language: 'Python',
    topics: ['data-structures', 'algorithms'],
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
    fork: false,
  },
  {
    id: 3,
    name: 'Algorithm-RSA',
    html_url: 'https://github.com/naurafitriaramadhanii/Algorithm-RSA',
    description: null,
    language: 'Python',
    topics: ['rsa', 'cryptography'],
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
    fork: false,
  },
  {
    id: 4,
    name: 'Portofolio',
    html_url: 'https://github.com/naurafitriaramadhanii/Portofolio',
    description: null,
    language: 'JavaScript',
    topics: ['portfolio', 'react', 'vite'],
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
    fork: false,
  },
];

export function inferCategory(repo) {
  const override = PROJECT_OVERRIDES[repo.name];
  if (override?.category) return override.category;

  const text = `${repo.name} ${repo.description || ''} ${(repo.topics || []).join(' ')} ${
    repo.language || ''
  }`.toLowerCase();

  if (
    /data|eda|stat|forecast|regression|powerbi|sql|warehouse|etl|tsdw|ml|machine|analytics|r\b|jupyter/.test(
      text
    )
  ) {
    return 'data';
  }
  if (/algo|rsa|struct|tree|graph|sort|crypto|leet|dsa/.test(text)) {
    return 'algorithms';
  }
  if (/web|react|vite|astro|html|css|portfolio|portofolio|next/.test(text)) {
    return 'web';
  }
  return 'data';
}

export function inferVisualType(repo, category) {
  const override = PROJECT_OVERRIDES[repo.name];
  if (override?.visualType) return override.visualType;
  if (category === 'algorithms') return 'nodes';
  if (category === 'web') return 'blueprint';
  return 'chart';
}

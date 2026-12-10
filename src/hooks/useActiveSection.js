import { useEffect, useState } from 'react';

const DEFAULT_IDS = ['home', 'about', 'experience', 'projects', 'contact'];

/**
 * Tracks which section is currently in view using a lightweight IntersectionObserver.
 * Zero wheel hijacking and zero scroll-event layout thrashing.
 */
export default function useActiveSection(ids = DEFAULT_IDS) {
  const [activeId, setActiveId] = useState(ids[0] || 'home');

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const visibleRatios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId = null;
        let bestRatio = 0;

        for (const id of ids) {
          const ratio = visibleRatios.get(id) || 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -45% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}

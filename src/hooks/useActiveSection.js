import { useEffect, useState } from 'react';

const DEFAULT_IDS = ['home', 'about', 'experience', 'projects', 'contact'];

/**
 * Tracks which top-level section is currently in the main reading band using
 * a passive IntersectionObserver (zero scroll/wheel listeners, zero layout thrashing).
 * Compares visible pixel height (`intersectionRect.height`) instead of `intersectionRatio`
 * so tall sections like Experience & Projects are never penalized against shorter sections.
 */
export default function useActiveSection(ids = DEFAULT_IDS) {
  const [activeId, setActiveId] = useState(ids[0] || 'home');

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const visibleHeights = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleHeights.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRect.height : 0
          );
        });

        let bestId = null;
        let bestHeight = 0;

        for (const id of ids) {
          const height = visibleHeights.get(id) || 0;
          if (height > bestHeight) {
            bestHeight = height;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -45% 0px',
        threshold: [0, 0.05, 0.15, 0.3, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}

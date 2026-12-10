import { useEffect } from 'react';

const DEFAULT_IDS = ['home', 'about', 'experience', 'projects', 'contact'];
const EDGE = 4; // px tolerance when deciding "at the edge" of a section

const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/**
 * Section-by-section scrolling.
 *
 * - A wheel / key scroll that reaches the edge of a section glides (slowly, eased)
 *   to the next / previous section and stops there.
 * - Sections taller than the viewport are still scrolled normally inside, and the
 *   scroll stops exactly at their bottom / top before moving on.
 * - Disabled on touch devices and when the user prefers reduced motion.
 */
export default function useSectionScroll(ids = DEFAULT_IDS) {
  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (coarse.matches || reduced.matches) return undefined;

    let animating = false;
    let rafId = 0;
    let cooldownTimer = 0;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    // Scroll range [top, bottom] in which section `i` is "current".
    const getMetrics = () =>
      ids
        .map((id, i) => {
          const el = document.getElementById(id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          const absTop = rect.top + window.scrollY;
          let top = 0;
          if (i > 0) {
            const header = document.querySelector('header');
            const headerH = header ? header.getBoundingClientRect().height : 70;
            const padTop = parseFloat(getComputedStyle(el).paddingTop) || 0;
            top = absTop + padTop - headerH - 12;
          }
          top = Math.max(0, Math.min(top, maxScroll()));
          const bottom = Math.max(
            top,
            Math.min(absTop + rect.height - window.innerHeight, maxScroll())
          );
          return { id, top, bottom };
        })
        .filter(Boolean);

    const stopAnimation = () => {
      cancelAnimationFrame(rafId);
      clearTimeout(cooldownTimer);
      animating = false;
    };

    const animateTo = (target) => {
      const start = window.scrollY;
      const dist = target - start;
      if (Math.abs(dist) < 2) return false;

      const duration = Math.min(1200, Math.max(700, Math.abs(dist) * 0.65));
      const t0 = performance.now();
      animating = true;

      const tick = (now) => {
        const p = Math.min(1, (now - t0) / duration);
        window.scrollTo({ top: start + dist * easeInOutCubic(p), behavior: 'instant' });
        if (p < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          // short cooldown swallows leftover trackpad inertia
          cooldownTimer = setTimeout(() => {
            animating = false;
          }, 250);
        }
      };
      rafId = requestAnimationFrame(tick);
      return true;
    };

    // Returns true when the event was consumed by a section glide.
    const handleScroll = (px) => {
      if (Math.abs(px) < 2) return false;
      const sections = getMetrics();
      if (sections.length === 0) return false;

      const y = window.scrollY;
      let idx = 0;
      sections.forEach((s, i) => {
        if (s.top <= y + EDGE) idx = i;
      });
      const cur = sections[idx];
      const step = Math.abs(px);

      if (px > 0) {
        if (y < cur.bottom - EDGE) {
          // still content below inside this section
          if (cur.bottom - y <= step) return animateTo(cur.bottom);
          return false;
        }
        if (idx < sections.length - 1) return animateTo(sections[idx + 1].top);
        return false; // last section -> let the footer scroll natively
      }

      const dist = y - cur.top;
      if (dist > EDGE) {
        if (dist <= step) return animateTo(cur.top);
        return false;
      }
      if (idx > 0) return animateTo(sections[idx - 1].bottom);
      return false;
    };

    const dialogOpen = () => !!document.querySelector('[role="dialog"]');

    const onWheel = (e) => {
      if (e.ctrlKey || e.defaultPrevented || dialogOpen()) return;
      if (e.target instanceof Element && e.target.closest('textarea, [data-no-section-scroll]')) {
        return;
      }
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX) || e.deltaY === 0) return;
      if (animating) {
        e.preventDefault();
        return;
      }
      const px =
        e.deltaMode === 1
          ? e.deltaY * 16
          : e.deltaMode === 2
            ? e.deltaY * window.innerHeight
            : e.deltaY;
      if (handleScroll(px)) e.preventDefault();
    };

    const onKeyDown = (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || dialogOpen()) return;
      const active = document.activeElement;
      if (active && active.matches('input, textarea, select, button, a, [contenteditable="true"]')) {
        return;
      }

      let px = 0;
      switch (e.key) {
        case 'ArrowDown':
          px = 60;
          break;
        case 'ArrowUp':
          px = -60;
          break;
        case 'PageDown':
          px = window.innerHeight * 0.9;
          break;
        case 'PageUp':
          px = -window.innerHeight * 0.9;
          break;
        case ' ':
          px = (e.shiftKey ? -1 : 1) * window.innerHeight * 0.9;
          break;
        default:
          return;
      }

      if (animating) {
        e.preventDefault();
        return;
      }
      if (handleScroll(px)) e.preventDefault();
    };

    // Navbar / CTA anchors glide with the same easing
    const onClick = (e) => {
      const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!link) return;
      const id = link.getAttribute('href').slice(1);
      const target = getMetrics().find((s) => s.id === id);
      if (!target) return;
      e.preventDefault();
      stopAnimation();
      animateTo(target.top);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onClick);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onClick);
      stopAnimation();
    };
  }, [ids]);
}

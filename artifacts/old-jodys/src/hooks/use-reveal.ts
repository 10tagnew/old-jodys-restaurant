import { useEffect } from 'react';

/**
 * Fades `[data-reveal]` blocks up once as they enter the viewport. Content is
 * only hidden after this runs, so it stays visible if scripting fails.
 */
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.documentElement.classList.add('js');
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove('will-reveal');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    for (const node of nodes) {
      if (node.getBoundingClientRect().top < window.innerHeight) continue;
      node.classList.add('will-reveal');
      observer.observe(node);
    }
    return () => {
      observer.disconnect();
      nodes.forEach((node) => node.classList.remove('will-reveal'));
    };
  }, []);
}

/**
 * Shared IntersectionObserver factory for scroll-reveal animations.
 * Adds 'is-visible' to each matching element when it enters the viewport.
 * Respects data-delay (ms) for staggered reveals.
 */
export function observeReveal(selector: string, threshold = 0.15): void {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number((entry.target as HTMLElement).dataset.delay ?? 0);
        setTimeout(() => entry.target.classList.add("is-visible"), delay);
        observer.unobserve(entry.target);
      });
    },
    { threshold }
  );
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => observer.observe(el));
}

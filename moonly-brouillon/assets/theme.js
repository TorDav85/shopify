/**
 * Theme-wide behaviour that is not tied to one section.
 *
 * Reveal on scroll: section content fades up the first time it enters the
 * viewport. The `js` class is set on <html> first, so without JavaScript (or
 * with reduced motion) everything is simply visible.
 */
(() => {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // In the theme editor everything stays visible so each section can be edited.
  const editor = window.Shopify && window.Shopify.designMode;
  if (reduced || editor || !('IntersectionObserver' in window)) return;

  const selector = [
    '.hero__text',
    '.heading',
    '.manifesto__statement',
    '.featured__frame',
    '.featured__info',
    '.referral__inner',
    '.signup__grid',
    '.faq__item',
    '.shop__intro-inner',
    '.shop__help-link',
    '.shop__pack',
    '.shop__card',
    '.journal__card',
    '.reels__item',
    '.recos__list > li',
    '.flux__card',
    '.layers__item',
    '.manifesto__value'
  ].join(',');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );

  const watch = (scope) => {
    scope.querySelectorAll(selector).forEach((element) => {
      if (element.classList.contains('is-revealed') || element.closest('.drawer, dialog')) return;
      // Stagger siblings in grids so cards arrive one after the other.
      const index = Array.prototype.indexOf.call(element.parentElement.children, element);
      element.style.setProperty('--reveal-delay', `${Math.min(index, 6) * 70}ms`);
      element.classList.add('reveal');
      observer.observe(element);
    });
  };

  root.classList.add('js-reveal');
  watch(document);

  // Sections re-rendered in the theme editor appear at once, without animation.
  document.addEventListener('shopify:section:load', (event) => {
    event.target.querySelectorAll(selector).forEach((element) => element.classList.add('is-revealed'));
  });
})();

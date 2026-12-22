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

// Send the replacement together, keeping other cart lines intact.
document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-upgrade]');
  if (!button || button.disabled) return;
  const { source, upgrade, count, total, cart } = button.dataset;
  const error = button.nextElementSibling;
  const root = window.Shopify?.routes?.root || '/';
  button.disabled = true;
  error.textContent = '';
  try {
    const current = await fetch(root + 'cart.js', { cache: 'no-store' }).then(r => r.json());
    const line = current.items.find(item => item.key === source);
    if (line?.quantity !== Number(count) || current.total_price !== Number(total) ||
        current.total_discount || current.items.some(item => item.handle === 'le-trio-seconde-peau')) {
      window.location.assign(cart);
      return;
    }
    const response = await fetch(root + 'cart/update.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ updates: { [source]: 0, [upgrade]: 1 } })
    });
    const data = await response.json();
    if (!response.ok || data.status || !data.items?.some(item => String(item.variant_id) === upgrade && item.quantity === 1) ||
        data.items.some(item => item.key === source)) throw new Error();
    window.location.assign(cart);
  } catch {
    error.textContent = 'Impossible de confirmer le changement. Actualisez le panier avant de réessayer.';
    button.disabled = false;
  }
});

document.addEventListener('change', event => {
  const box = event.target.closest('.rotation');
  if (!box) return;
  const total = Number(box.querySelector('[data-before]').value) + Number(box.querySelector('[data-drying]').value);
  box.querySelector('output').textContent = total === 1 ? 'Une culotte suffit pour ce rythme.' :
    'Prévoyez ' + total + ' culottes pour ce rythme.' + (total === 3 ? ' Le trio réunit trois pièces identiques.' : '');
});

function revealCare() {
  const care = document.getElementById('entretien');
  if (care && location.hash === '#entretien') care.open = true;
}
window.addEventListener('hashchange', revealCare);
revealCare();

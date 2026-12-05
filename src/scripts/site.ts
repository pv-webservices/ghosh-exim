// Drawer (right-side mobile menu) -------------------------------------------
const drawer = document.querySelector<HTMLDialogElement>('#mobile-menu');
const openButton = document.querySelector<HTMLButtonElement>('[data-open-menu]');
openButton?.addEventListener('click', () => drawer?.showModal());
drawer?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => drawer.close()));
drawer?.addEventListener('close', () => openButton?.focus({ preventScroll: true }));

document.querySelectorAll<HTMLDialogElement>('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) dialog.close();
  });
});
matchMedia('(min-width: 1181px)').addEventListener('change', event => { if (event.matches) drawer?.close(); });

// Products dropdown (click/keyboard/touch; hover handled in CSS) ----------
document.querySelectorAll<HTMLElement>('[data-dropdown]').forEach(item => {
  const button = item.querySelector<HTMLButtonElement>('.nav-caret');
  const setOpen = (open: boolean) => {
    item.classList.toggle('is-open', open);
    button?.setAttribute('aria-expanded', String(open));
  };
  button?.addEventListener('click', event => {
    event.stopPropagation();
    setOpen(!item.classList.contains('is-open'));
  });
  document.addEventListener('click', event => { if (!item.contains(event.target as Node)) setOpen(false); });
  item.addEventListener('focusout', event => {
    if (!item.contains(event.relatedTarget as Node | null)) setOpen(false);
  });
  item.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !item.classList.contains('is-open')) return;
    setOpen(false);
    button?.focus();
  });
});

// Header shadow once the page scrolls -------------------------------------
const header = document.querySelector('[data-header]');
if (header) {
  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:8px;pointer-events:none';
  document.body.prepend(sentinel);
  new IntersectionObserver(([entry]) => header.classList.toggle('is-scrolled', !entry.isIntersecting)).observe(sentinel);
}

// Scroll reveals -----------------------------------------------------------
const revealTargets = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
  revealTargets.forEach(element => element.classList.add('is-in'));
} else {
  const reveals = new IntersectionObserver(entries => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('is-in');
      reveals.unobserve(target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealTargets.forEach(element => reveals.observe(element));
}

// Horizontal rails: arrow buttons -----------------------------------------
document.querySelectorAll<HTMLElement>('[data-rail]').forEach(root => {
  const track = root.querySelector<HTMLElement>('[data-rail-track]');
  if (!track) return;
  const step = () => Math.max(track.clientWidth * 0.8, 260);
  root.querySelector('[data-rail-prev]')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  root.querySelector('[data-rail-next]')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
});

// Category filters ----------------------------------------------------------
document.querySelectorAll<HTMLElement>('[data-filters]').forEach(filters => {
  const root = filters.closest('[data-filter-root]');
  const cards = root?.querySelectorAll<HTMLElement>('[data-category]');
  const status = root?.querySelector('[data-filter-status]');
  if (!cards) return;
  filters.hidden = false;
  const buttons = filters.querySelectorAll<HTMLButtonElement>('[data-filter]');
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const selected = button.dataset.filter;
    let count = 0;
    cards.forEach(card => {
      card.hidden = Boolean(selected && !card.dataset.category?.split('|').includes(selected));
      if (!card.hidden) {
        count++;
        card.classList.add('is-in');
      }
    });
    if (status) status.textContent = `${count} ${count === 1 ? 'item' : 'items'} shown`;
  }));
});

const year = document.querySelector('[data-year]');
if (year) year.textContent = String(new Date().getFullYear());

// Home: hide the floating WhatsApp button while the hero (with its own CTA) is on screen
const hero = document.querySelector('.hero');
if (hero && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    document.documentElement.classList.toggle('home-hero-visible', entry.isIntersecting);
  }, { rootMargin: '0px 0px -35% 0px' }).observe(hero);
}

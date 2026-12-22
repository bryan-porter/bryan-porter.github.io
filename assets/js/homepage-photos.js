(() => {
  const gallery = document.querySelector('[data-homepage-photos]');
  if (!gallery) return;
  const photos = [...gallery.querySelectorAll('img')];
  if (photos.length < 2) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer;
  let visible = true;
  let loading = false;
  const failed = new Set();
  const canRun = () => visible && !document.hidden && !reduced.matches;
  const schedule = () => {
    clearTimeout(timer);
    if (canRun() && !loading) timer = setTimeout(advance, 8000);
  };
  async function advance() {
    if (!canRun() || loading) return;
    loading = true;
    let next = (current + 1) % photos.length;
    while (next !== current && failed.has(next)) next = (next + 1) % photos.length;
    if (next === current) { loading = false; return; }
    const photo = photos[next];
    try {
      if (!photo.hasAttribute('src')) photo.src = photo.dataset.src;
      await photo.decode();
      if (canRun()) {
        photos[current].classList.remove('is-current');
        photos[current].setAttribute('aria-hidden', 'true');
        photo.classList.add('is-current');
        photo.removeAttribute('aria-hidden');
        current = next;
      }
    } catch {
      failed.add(next);
    } finally {
      loading = false;
      schedule();
    }
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }).observe(gallery);
  }
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
  schedule();
})();

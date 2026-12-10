---
---
// Home page. Loaded with `defer`, so the page is already parsed here.
(function () {
  // Each color card opens a full-screen gallery of that color's photos.
  // Phones get the 800px photos; wide screens the 1280px ones.
  const wideScreen = window.matchMedia('(min-width: 1000px)').matches;
  document.querySelectorAll('.net-card').forEach((card) => {
    const links = card.querySelectorAll('a[data-big]');
    if (wideScreen) links.forEach((link) => { link.href = link.dataset.big; });
    new SimpleLightbox(links, {
      captionSelector: 'self',
      captionsData: 'data-caption',
      captionPosition: 'top',
      overlayOpacity: 0.92,
      animationSpeed: 200,
      fadeSpeed: 250,
      preloading: false,
      widthRatio: 1,
      heightRatio: 1,
    });
  });

  // The phone "Замовити" bar steps aside while the order section itself is on screen.
  const orderBar = document.querySelector('.order-bar');
  const orderSection = document.getElementById('order');
  if (orderBar && orderSection && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      orderBar.classList.toggle('is-hidden', entries[0].isIntersecting);
    }).observe(orderSection);
  }

  // Live totals, after the photos have had their turn.
  window.addEventListener('load', () => {
    {% include_relative /shared/stats.js %}
  });
})();

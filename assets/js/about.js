---
---
// "Про нас" page. Loaded with `defer`, so the page is already parsed here.
{% include_relative /pages/about/copy_text.js %}

// How long we've been weaving (since 3 Dec 2022).
const monthsElement = document.getElementById('months');
if (monthsElement) {
  monthsElement.textContent = Math.floor((new Date() - new Date('2022-12-03')) / (1000 * 60 * 60 * 24 * 30.44));
}

// "Захисники дякують": the carousel starts, and its photos load, only when it gets
// near the screen; big photos load only when opened.
(function () {
  const root = document.querySelector('.splide.awards');
  if (!root) return;

  function mount() {
    new Splide(root, {
      perPage    : 3,
      focus      : 0,
      pagination : true,
      arrows     : true,
      lazyLoad   : 'nearby',
      height     : '20vw',
      gap        : '1rem',
      breakpoints: {
        767: { perPage: 1, height: '50vw' },
        990: { perPage: 2, height: '30vw' },
      },
    }).mount();

    new SimpleLightbox(root.querySelectorAll('.splide__slide a'), {
      captions: false,
      overlayOpacity: 0.92,
      animationSpeed: 200,
      fadeSpeed: 250,
      preloading: false,
      widthRatio: 1,
      heightRatio: 1,
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      mount();
    }, { rootMargin: '400px 0px' });
    observer.observe(root);
  } else {
    mount();
  }
})();

// Live totals, after the page itself has loaded.
window.addEventListener('load', () => {
  {% include_relative /shared/stats.js %}
});

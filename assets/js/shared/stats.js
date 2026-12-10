// Live totals from the workshop's Google Sheet. Only cells Q1:R1 are requested
// ("Сплетено: N м²", "N сіток сплетено"), not the whole sheet.
// Fills every [data-stat="nets"|"area"] element and reveals [data-stats] blocks.
(function () {
  const statsUrl = 'https://docs.google.com/spreadsheets/d/1CAeRDOmbZOd48UojQwJngqi4ptm6aH54dANQB9NB3Bk/gviz/tq?range=Q1:R1&headers=0';

  function numberWithSpaces(number) {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function countUp(element, to) {
    const from = parseInt(element.textContent.replace(/\D/g, ''), 10) || 0;
    const start = performance.now();
    (function step(now) {
      const progress = Math.min(1, (now - start) / 1000);
      element.textContent = numberWithSpaces(Math.round(from + (to - from) * progress));
      if (progress < 1) requestAnimationFrame(step);
    })(start);
  }

  fetch(statsUrl)
    .then((response) => response.text())
    .then((body) => {
      const match = body.match(/Сплетено:\s*(\d+)\s*м².*?(\d+)\s*сіток сплетено/);
      if (!match) return;
      const stats = { area: parseInt(match[1], 10), nets: parseInt(match[2], 10) };
      document.querySelectorAll('[data-stats]').forEach((element) => element.classList.add('is-loaded'));
      document.querySelectorAll('[data-stat]').forEach((element) => countUp(element, stats[element.dataset.stat]));
    })
    .catch(() => {});
})();

// nav.js — set aria-current="page" on the navbar link that matches the current page
(function () {
  try {
    const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
    if (!navLinks.length) return;

    const path = window.location.pathname || '';
    const filename = path.split('/').pop() || 'index.html';

    // find a link whose href basename matches filename
    const match = navLinks.find(a => {
      try {
        const href = a.getAttribute('href') || '';
        const hrefName = href.split('/').pop();
        return hrefName === filename;
      } catch (e) {
        return false;
      }
    });

    if (match) {
      match.setAttribute('aria-current', 'page');
    }
  } catch (e) {
    // silent fail
  }
})();

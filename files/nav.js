// nav.js — mark the current navbar item.
// Pages can set <body data-section="photos"> to make nested pages highlight the right top-level section.
(function () {
  try {
    const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
    if (!navLinks.length) return;

    const section = document.body?.dataset?.section;
    const path = window.location.pathname || '';
    const filename = path.split('/').pop() || 'index.html';

    let match = null;
    if (section) {
      match = navLinks.find(a => a.dataset.navTarget === section);
    }
    if (!match) {
      match = navLinks.find(a => {
        const href = a.getAttribute('href') || '';
        const hrefName = href.split('/').pop() || 'index.html';
        return hrefName === filename;
      });
    }
    if (match) match.setAttribute('aria-current', 'page');
  } catch (e) {
    // personal websites should not die because nav highlighting failed
  }
})();

// theme.js — tiny light/dark toggle with localStorage.
(function () {
  const KEY = 'mk-theme';

  function getStoredTheme() {
    try { return localStorage.getItem(KEY); }
    catch (e) { return null; }
  }

  function setStoredTheme(theme) {
    try { localStorage.setItem(KEY, theme); }
    catch (e) {}
  }

  function systemDefault() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    const actual = theme || getStoredTheme() || systemDefault();
    document.documentElement.dataset.theme = actual;
    return actual;
  }

  function labelFor(theme) {
    return theme === 'light' ? 'dark mode' : 'light mode';
  }

  function makeToggle() {
    const header = document.querySelector('.page-header');
    if (!header || document.querySelector('.theme-toggle')) return;

    const tools = document.createElement('div');
    tools.className = 'site-tools';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';

    function syncButton() {
      const current = document.documentElement.dataset.theme || applyTheme();
      button.textContent = labelFor(current);
      button.setAttribute('aria-label', 'Switch to ' + labelFor(current));
      button.setAttribute('aria-pressed', current === 'light' ? 'true' : 'false');
    }

    button.addEventListener('click', function () {
      const current = document.documentElement.dataset.theme || applyTheme();
      const next = current === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      setStoredTheme(next);
      syncButton();
    });

    tools.appendChild(button);
    header.appendChild(tools);
    syncButton();
  }

  applyTheme();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', makeToggle);
  } else {
    makeToggle();
  }
})();

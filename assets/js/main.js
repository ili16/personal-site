(() => {
  const root = document.documentElement;
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };

  // Theme: follows the system until someone picks one.
  const isDark = () => root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  document.querySelector('[data-theme-toggle]').addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    save('theme', root.dataset.theme);
  });

  // Recipe card
  if (document.querySelector('.recipe-card')) {
    document.querySelector('[data-print]').addEventListener('click', () => print());
    document.querySelector('[data-reset]').addEventListener('click', () =>
      document.querySelectorAll('.recipe-card input').forEach(i => { i.checked = false; }));
  }
})();

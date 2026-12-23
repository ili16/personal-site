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

  // Recipe view: #card and #story are linkable, the last choice is remembered.
  const views = document.querySelectorAll('[data-view-set]');
  const show = view => {
    root.dataset.view = view;
    views.forEach(b => b.setAttribute('aria-pressed', b.dataset.viewSet === view));
  };
  if (views.length) {
    show(root.dataset.view);
    views.forEach(b => b.addEventListener('click', () => {
      show(b.dataset.viewSet);
      save('recipe-view', b.dataset.viewSet);
      history.replaceState(null, '', '#' + b.dataset.viewSet);
    }));
    addEventListener('hashchange', () => {
      const view = location.hash.slice(1);
      if (view === 'card' || view === 'story') show(view);
    });
    document.querySelector('[data-print]').addEventListener('click', () => print());
    document.querySelector('[data-reset]').addEventListener('click', () =>
      document.querySelectorAll('.recipe-card input').forEach(i => { i.checked = false; }));
  }
})();

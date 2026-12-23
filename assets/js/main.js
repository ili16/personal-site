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

  // Search: loads the generated index the first time it is opened.
  const dialog = document.querySelector('.search');
  const input = dialog.querySelector('input');
  const list = dialog.querySelector('ul');
  const status = dialog.querySelector('.search-status');
  // One character in, one character out, so positions still match the original text.
  const fold = text => [...text].map(c => {
    const f = c.toLowerCase().normalize('NFD')[0];
    return f.length === c.length ? f : c;
  }).join('');
  const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let index;

  const load = () => index ??= fetch(dialog.dataset.index)
    .then(r => r.ok ? r.json() : Promise.reject(new Error(r.status)))
    .then(pages => pages.map(p => ({
      ...p,
      foldedTitle: fold(p.title), foldedKind: fold(p.kind),
      foldedIngredients: fold(p.ingredients), foldedText: fold(p.text),
    })))
    .catch(error => { index = undefined; throw error; });

  const score = (page, words) => {
    let total = 0;
    for (const word of words) {
      const start = page.foldedTitle.search(new RegExp('(^|[^\\p{L}])' + escape(word), 'u'));
      if (start >= 0) total += 100;
      else if (page.foldedTitle.includes(word)) total += 60;
      else if (page.foldedKind.includes(word)) total += 30;
      else if (page.foldedIngredients.includes(word)) total += 20;
      else if (page.foldedText.includes(word)) total += 5;
      else return 0;
    }
    return total;
  };

  // Text with the matches marked, built from nodes so page text is never read as HTML.
  const marked = (text, words) => {
    const out = document.createDocumentFragment();
    const folded = fold(text);
    let from = 0;
    for (const m of folded.matchAll(new RegExp(words.map(escape).join('|'), 'g'))) {
      out.append(text.slice(from, m.index));
      const mark = document.createElement('mark');
      mark.textContent = text.slice(m.index, from = m.index + m[0].length);
      out.append(mark);
    }
    out.append(text.slice(from));
    return out;
  };

  const snippet = (page, words) => {
    for (const [text, folded] of [[page.ingredients, page.foldedIngredients], [page.text, page.foldedText]]) {
      const hit = words.map(w => folded.indexOf(w)).filter(i => i >= 0).sort((a, b) => a - b)[0];
      if (hit === undefined) continue;
      const start = hit < 40 ? 0 : text.indexOf(' ', hit - 40) + 1 || hit;
      const from = Math.min(start, hit);
      return (from ? '… ' : '') + text.slice(from, hit + 70).trim() + (hit + 70 < text.length ? ' …' : '');
    }
    return '';
  };

  const search = async () => {
    const query = input.value;
    const words = [...new Set(fold(query).split(/\s+/).filter(Boolean))];
    let pages;
    try { pages = await load(); } catch {
      list.replaceChildren();
      status.textContent = dialog.dataset.error;
      return;
    }
    if (query !== input.value) return;
    const hits = words.length ? pages
      .map(page => ({ page, points: score(page, words) }))
      .filter(h => h.points)
      .sort((a, b) => b.points - a.points || a.page.title.localeCompare(b.page.title)) : [];
    status.textContent = words.length && !hits.length ? dialog.dataset.none : '';
    list.replaceChildren(...hits.map(({ page }) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const title = document.createElement('b');
      const kind = document.createElement('small');
      link.href = page.url;
      title.append(marked(page.title, words));
      kind.textContent = page.kind;
      link.append(title, kind);
      const text = snippet(page, words);
      if (text) {
        const p = document.createElement('p');
        p.append(marked(text, words));
        link.append(p);
      }
      item.append(link);
      return item;
    }));
  };

  const open = () => { if (!dialog.open) { dialog.showModal(); input.select(); search(); } };
  document.querySelector('[data-search-open]').addEventListener('click', open);
  input.addEventListener('input', search);
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  addEventListener('keydown', e => {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.target.closest('input, textarea')) { e.preventDefault(); open(); }
  });
  // Enter opens the best match; the arrow keys move through the results.
  dialog.addEventListener('keydown', e => {
    const links = [...list.querySelectorAll('a')];
    if (e.key === 'Enter' && e.target === input) {
      e.preventDefault();
      links[0]?.click();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const at = links.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1);
      e.preventDefault();
      (links[at] ?? (at < 0 ? input : links.at(-1)))?.focus();
    }
  });
})();

/* main.js - navigation, portfolio rendering/filtering, project viewer, misc */
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);

  // Footer year
  $('#year').textContent = new Date().getFullYear();

  // Mobile menu
  const toggle = $('.nav-toggle'), menu = $('#nav-menu');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Highlight current section in the nav
  const links = [...menu.querySelectorAll('a[href^="#"]:not(.btn)')];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(a => { const t = $(a.getAttribute('href')); if (t) io.observe(t); });
  }

  // Back to top
  const top = $('#to-top');
  addEventListener('scroll', () => top.classList.toggle('show', scrollY > 700), { passive: true });

  // Portfolio: data comes from js/projects-data.js
  const projects = window.PROJECTS || [], cats = window.CATEGORIES || [];
  const grid = $('#projects'), filters = $('#filters');
  const label = key => (cats.find(c => c[0] === key) || [, key])[1];
  const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt) n.textContent = txt; return n; };

  function render(filter) {
    grid.textContent = '';
    projects.filter(p => filter === 'all' || p.category === filter).forEach(p => {
      const fig = el('figure', 'project');
      const btn = el('button'); btn.type = 'button';
      btn.setAttribute('aria-label', 'View project: ' + p.title);
      const img = new Image(); img.src = p.image; img.alt = p.alt || p.title; img.loading = 'lazy'; img.decoding = 'async';
      const over = el('span', 'over', 'View Project'); over.style.display = 'block';
      btn.append(img, over);
      if (p.placeholder) btn.append(el('span', 'badge', 'Sample placeholder'));
      btn.addEventListener('click', () => openViewer(p));
      const meta = el('figcaption', 'p-meta');
      meta.append(el('h3', '', p.title), el('p', '', label(p.category) + ' - ' + p.tools));
      fig.append(btn, meta); grid.append(fig);
    });
    if (!grid.children.length) grid.append(el('p', '', 'No projects in this category yet.'));
  }
  cats.forEach(([key, name], i) => {
    const b = el('button', '', name); b.type = 'button';
    b.setAttribute('aria-pressed', i === 0);
    b.addEventListener('click', () => {
      filters.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      render(key);
    });
    filters.append(b);
  });
  render('all');

  // Project viewer (native <dialog>)
  const dlg = $('#viewer');
  function openViewer(p) {
    $('#v-img').src = p.image; $('#v-img').alt = p.alt || p.title;
    $('#v-cat').textContent = label(p.category);
    $('#v-title').textContent = p.title;
    $('#v-desc').textContent = p.description;
    $('#v-tools').textContent = p.tools;
    dlg.showModal();
  }
  $('#v-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
})();

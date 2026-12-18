/* Retro desktop portfolio. You should not need to edit this file:
 * all content lives in data.js. */
(() => {
  'use strict';

  /* ---------- data (with ?edit local preview) ---------- */
  const EDIT = new URLSearchParams(location.search).has('edit');
  const LS_DATA = 'retro-portfolio:data';
  const LS_HISCORE = 'retro-portfolio:snake-hi';
  const FILE_DATA = window.SITE || {};
  let SITE = FILE_DATA;
  let localPreview = false;
  if (EDIT) {
    try {
      const saved = localStorage.getItem(LS_DATA);
      if (saved) { SITE = JSON.parse(saved); localPreview = true; }
    } catch (e) { console.warn('Ignoring broken local preview data', e); }
  }
  const meta = SITE.meta || {};
  const ICONS = window.ICONS || {};

  /* ---------- helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const mobile = () => matchMedia('(max-width: 767px)').matches;
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
    }
    return el;
  }
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = (u) => (/^\s*(javascript|vbscript|data):/i.test(u) && !/^\s*data:image\//i.test(u) ? '#' : u);
  const iconSrc = (name) => {
    if (!name) return ICONS.folder;
    if (ICONS[name]) return ICONS[name];
    return name; // path or URL
  };
  const isExternal = (href) => /^https?:\/\//i.test(href || '');
  const linkAttrs = (href, external) => ({
    href: safeUrl(href),
    target: external ?? isExternal(href) ? '_blank' : null,
    rel: external ?? isExternal(href) ? 'noopener noreferrer' : null,
  });
  // Pixel icons in images/lang/ for the languages on the project cards.
  const LANG_ICONS = new Set(['typescript', 'javascript', 'powershell', 'python', 'kotlin', 'csharp', 'c', 'gdscript']);
  const langSlug = (name) => String(name).toLowerCase().replace('#', 'sharp');
  const listFor = (def, id) => (Array.isArray(def.items) ? def.items : SITE[typeof def.items === 'string' ? def.items : id]) || [];

  /* ---------- tiny markdown ---------- */
  function inlineMd(text) {
    const codes = [];
    let t = esc(text).replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
    t = t
      .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, a, u) => `<img alt="${a}" src="${safeUrl(u)}">`)
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, l, u) => `<a href="${safeUrl(u)}" target="_blank" rel="noopener noreferrer">${l}</a>`)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, '$1<em>$2</em>')
      .replace(/(^|[^\w])_([^_\n]+)_(?!\w)/g, '$1<em>$2</em>');
    return t.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
  }
  function md(src) {
    const lines = String(src || '').replace(/\r/g, '').split('\n');
    const out = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (/^```/.test(line)) {
        const buf = [];
        i++;
        while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
        i++;
        out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`);
      } else if (/^#{1,3}\s/.test(line)) {
        const lvl = line.match(/^#+/)[0].length;
        out.push(`<h${lvl}>${inlineMd(line.replace(/^#+\s*/, ''))}</h${lvl}>`);
        i++;
      } else if (/^(-{3,}|\*{3,})\s*$/.test(line)) {
        out.push('<hr>'); i++;
      } else if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
        const ordered = /^\s*\d+\./.test(line);
        const items = [];
        while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) items.push(`<li>${inlineMd(lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, ''))}</li>`);
        out.push(ordered ? `<ol>${items.join('')}</ol>` : `<ul>${items.join('')}</ul>`);
      } else if (/^>\s?/.test(line)) {
        const buf = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
        out.push(`<blockquote>${inlineMd(buf.join(' '))}</blockquote>`);
      } else if (!line.trim()) {
        i++;
      } else {
        const buf = [];
        while (i < lines.length && lines[i].trim() && !/^(```|#{1,3}\s|>|\s*([-*]|\d+\.)\s+)/.test(lines[i])) buf.push(lines[i++]);
        out.push(`<p>${inlineMd(buf.join(' '))}</p>`);
      }
    }
    return out.join('\n');
  }

  /* ---------- page setup ---------- */
  document.title = meta.title || (SITE.owner && SITE.owner.name) || 'Portfolio';
  if (meta.lang) document.documentElement.lang = meta.lang;
  const root = document.documentElement.style;
  if (meta.wallpaper) root.setProperty('--wallpaper', meta.wallpaper);
  if (meta.wallpaperImage) root.setProperty('--wallpaper-image', `url("${meta.wallpaperImage}")`);
  const SCALE = Number(meta.uiScale) || 1;
  root.setProperty('--ui-scale', SCALE);

  const desktop = $('#desktop');
  const iconsEl = $('#icons');
  const tasksEl = $('#tasks');

  function updateBodyMax() {
    const avail = desktop.clientHeight / SCALE;
    root.setProperty('--body-max', Math.max(180, Math.round(avail - 70)) + 'px');
  }
  updateBodyMax();
  addEventListener('resize', updateBodyMax);

  /* ---------- window manager ---------- */
  const wins = new Map(); // id -> { id, el, frame, task, def, minimized, onClose, onKey }
  let zTop = 10;
  let activeId = null;
  let cascade = 0;

  function windowDef(id) {
    if (id.startsWith('post:')) {
      const a = (SITE.articles || []).find((x) => x.slug === id.slice(5));
      return a && { type: 'post', title: `${a.slug}.txt - Notepad`, icon: 'notepad', width: 600, article: a };
    }
    if (id === 'controlpanel') return { type: 'editor', title: 'Control Panel - data.js', icon: 'settings', width: 640 };
    return SITE.windows && SITE.windows[id];
  }

  function openWindow(id, scroll = true) {
    let w = wins.get(id);
    if (!w) {
      const def = windowDef(id);
      if (!def) { console.warn('No window called', id); return; }
      w = createWindow(id, def);
    }
    w.minimized = false;
    w.el.hidden = false;
    focusWindow(id);
    if (scroll && mobile()) w.el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function createWindow(id, def) {
    const frame = h('div', { class: 'window' });
    const el = h('section', { class: 'win', role: 'dialog', 'aria-label': def.title || id }, frame);
    const btnMin = h('button', { 'aria-label': 'Minimize', title: 'Minimize' });
    const btnMax = h('button', { 'aria-label': 'Maximize', title: 'Maximize' });
    const btnClose = h('button', { 'aria-label': 'Close', title: 'Close' });
    if (def.resizable === false) btnMax.disabled = true;
    const titleBar = h('div', { class: 'title-bar' },
      h('img', { class: 'tb-icon', src: iconSrc(def.icon), alt: '' }),
      h('div', { class: 'title-bar-text' }, def.title || id),
      h('div', { class: 'title-bar-controls' }, btnMin, btnMax, btnClose));
    const body = h('div', { class: 'window-body' });
    frame.append(titleBar, body);

    const w = { id, el, frame, def, minimized: false, onClose: null, onKey: null };
    wins.set(id, w);

    const content = RENDER[def.type] ? RENDER[def.type](def, id, w) : h('p', {}, `Unknown window type "${def.type}"`);
    body.append(content);

    let width = def.width || 480;
    if (def.fit) width = Math.max(330, Math.min(width, Math.floor((desktop.clientWidth - (def.x || 0) - 16) / SCALE)));
    frame.style.width = width + 'px';
    if (def.height) { frame.style.height = def.height + 'px'; el.classList.add('sized'); }

    if (def.resizable !== false) {
      const grip = h('div', { class: 'grip', 'aria-hidden': 'true' });
      frame.style.position = 'relative';
      frame.append(grip);
      enableResize(w, grip);
    }

    desktop.append(el);
    placeWindow(w);
    enableDrag(w, titleBar);

    el.addEventListener('pointerdown', () => focusWindow(id));
    btnMin.addEventListener('click', (e) => { e.stopPropagation(); minimizeWindow(id); });
    btnMax.addEventListener('click', (e) => { e.stopPropagation(); toggleMax(id); });
    btnClose.addEventListener('click', (e) => { e.stopPropagation(); closeWindow(id); });
    titleBar.addEventListener('dblclick', (e) => { if (!e.target.closest('button') && def.resizable !== false) toggleMax(id); });

    w.task = h('button', { class: 'task', title: def.title || id },
      h('img', { src: iconSrc(def.icon), alt: '' }), h('span', {}, def.title || id));
    w.task.addEventListener('click', () => {
      if (activeId === id && !w.minimized) minimizeWindow(id);
      else openWindow(id);
    });
    tasksEl.append(w.task);
    return w;
  }

  function placeWindow(w) {
    const dw = desktop.clientWidth, dh = desktop.clientHeight;
    const ww = w.el.offsetWidth, wh = w.el.offsetHeight;
    let x, y;
    if (w.def.center) { x = (dw - ww) / 2; y = Math.max(16, (dh - wh) / 2 - 40); }
    else if (w.def.x != null && w.def.y != null) { x = w.def.x; y = w.def.y; }
    else {
      const step = cascade++ % 8;
      x = Math.max(110, Math.min((dw - ww) / 2, 260)) + step * 26;
      y = 24 + step * 26;
    }
    x = Math.max(0, Math.min(x, dw - ww));
    y = Math.max(0, Math.min(y, Math.max(0, dh - wh)));
    w.el.style.left = Math.round(x) + 'px';
    w.el.style.top = Math.round(y) + 'px';
  }

  function focusWindow(id) {
    const w = wins.get(id);
    if (!w) return;
    if (activeId !== id || w.el.style.zIndex != zTop) w.el.style.zIndex = ++zTop;
    activeId = id;
    for (const [oid, ow] of wins) {
      const on = oid === id && !ow.minimized;
      ow.frame.querySelector('.title-bar').classList.toggle('inactive', !on);
      ow.task.classList.toggle('active', on);
    }
  }

  function topVisible() {
    let best = null;
    for (const w of wins.values()) if (!w.minimized && (!best || +w.el.style.zIndex > +best.el.style.zIndex)) best = w;
    return best;
  }

  function minimizeWindow(id) {
    const w = wins.get(id);
    if (!w) return;
    w.minimized = true;
    w.el.hidden = true;
    const next = topVisible();
    if (next) focusWindow(next.id);
    else { activeId = null; w.task.classList.remove('active'); }
  }

  function toggleMax(id) {
    const w = wins.get(id);
    if (w && !mobile()) w.el.classList.toggle('maximized');
  }

  function closeWindow(id) {
    const w = wins.get(id);
    if (!w) return;
    if (w.onClose) w.onClose();
    w.el.remove();
    w.task.remove();
    wins.delete(id);
    if (id.startsWith('post:') && location.hash === '#' + id.replace(':', '/')) history.replaceState(null, '', location.pathname + location.search);
    if (activeId === id) {
      activeId = null;
      const next = topVisible();
      if (next) focusWindow(next.id);
    }
  }

  function enableDrag(w, handle) {
    handle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.target.closest('button') || mobile() || w.el.classList.contains('maximized')) return;
      e.preventDefault();
      const sx = e.clientX, sy = e.clientY;
      const ox = w.el.offsetLeft, oy = w.el.offsetTop;
      const dw = desktop.clientWidth, dh = desktop.clientHeight, ww = w.el.offsetWidth;
      try { handle.setPointerCapture(e.pointerId); } catch { /* synthetic or stale pointer */ }
      const move = (ev) => {
        const x = Math.max(60 - ww, Math.min(ox + ev.clientX - sx, dw - 60));
        const y = Math.max(0, Math.min(oy + ev.clientY - sy, dh - 24));
        w.el.style.left = x + 'px';
        w.el.style.top = y + 'px';
      };
      const up = () => { handle.removeEventListener('pointermove', move); handle.removeEventListener('pointerup', up); handle.removeEventListener('pointercancel', up); };
      handle.addEventListener('pointermove', move);
      handle.addEventListener('pointerup', up);
      handle.addEventListener('pointercancel', up);
    });
  }

  function enableResize(w, grip) {
    grip.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || mobile()) return;
      e.preventDefault(); e.stopPropagation();
      focusWindow(w.id);
      const sx = e.clientX, sy = e.clientY;
      const sw = w.frame.offsetWidth, sh = w.frame.offsetHeight;
      try { grip.setPointerCapture(e.pointerId); } catch { /* synthetic or stale pointer */ }
      const move = (ev) => {
        w.el.classList.add('sized');
        w.frame.style.width = Math.max(240, Math.round(sw + (ev.clientX - sx) / SCALE)) + 'px';
        w.frame.style.height = Math.max(140, Math.round(sh + (ev.clientY - sy) / SCALE)) + 'px';
      };
      const up = () => { grip.removeEventListener('pointermove', move); grip.removeEventListener('pointerup', up); grip.removeEventListener('pointercancel', up); };
      grip.addEventListener('pointermove', move);
      grip.addEventListener('pointerup', up);
      grip.addEventListener('pointercancel', up);
    });
  }

  // Keyboard goes to the focused window only (so Snake doesn't steal arrows from everyone).
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !startMenu.hidden) { toggleStart(false); return; }
    const w = activeId && wins.get(activeId);
    if (w && !w.minimized && w.onKey) w.onKey(e);
  });

  /* ---------- window contents ---------- */
  const statusBar = (...fields) => h('div', { class: 'status-bar' }, fields.map((f) => h('p', { class: 'status-bar-field' }, f)));

  const RENDER = {
    about() {
      const o = SITE.owner || {};
      return h('div', { class: 'about' },
        h('div', { class: 'about-head' },
          o.photo && h('img', { src: o.photo, alt: o.name || '' }),
          h('div', {},
            h('h3', {}, o.name),
            o.bio && h('p', {}, o.bio),
            o.bioSecondary && h('p', { class: 'secondary' }, o.bioSecondary))),
        (o.facts || []).length > 0 && h('dl', { class: 'facts' }, o.facts.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])),
        (SITE.contacts || []).length > 0 && [
          h('hr'),
          h('p', { class: 'label' }, o.contactHeading || 'Get in touch'),
          h('div', { class: 'chips' }, SITE.contacts.map((c) => h('a', { class: 'btn-link', ...linkAttrs(c.href) }, c.icon && h('img', { class: 'pf', src: iconSrc(c.icon), alt: '' }), c.label))),
        ],
        (SITE.skills || []).length > 0 && [
          h('hr'),
          h('p', { class: 'label' }, o.skillsHeading || 'Skillset'),
          h('div', { class: 'skills' }, SITE.skills.map((s) => h('span', {}, s))),
        ]);
    },

    articles(def, id) {
      const items = [...listFor(def, id)].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      const b = def.banner;
      return h('div', {},
        b && h('div', { class: 'banner' }, b.text, ' ', b.href && h('a', linkAttrs(b.href), b.linkText || b.href)),
        h('ul', { class: 'alist' }, items.map((a) => {
          const title = a.body
            ? h('button', { class: 't', onclick: () => openPost(a.slug) }, a.title)
            : h('a', { class: 't', ...linkAttrs(a.url || '#') }, a.title);
          return h('li', {},
            h('img', { src: iconSrc(a.icon || 'notepad'), alt: '' }),
            h('div', { class: 'info' }, title, a.date && h('span', { class: 'd' }, a.date), a.excerpt && h('p', { class: 'x' }, a.excerpt)));
        })),
        statusBar(`${items.length} object(s)`));
    },

    post(def) {
      const a = def.article;
      return h('div', { class: 'paper' },
        h('h1', {}, a.title),
        a.date && h('p', { class: 'date' }, a.date),
        h('div', { class: 'md', html: md(a.body) }));
    },

    text(def) {
      return h('div', { class: 'paper' }, h('div', { class: 'md', html: md(def.body) }));
    },

    projects(def, id) {
      const items = listFor(def, id);
      const cats = [...new Set(items.map((p) => p.category).filter(Boolean))];
      const grid = h('div', { class: 'grid' });
      const status = h('p', { class: 'status-bar-field' });
      const draw = (cat) => {
        const shown = cat ? items.filter((p) => p.category === cat) : items;
        grid.replaceChildren(...shown.map((p) => {
          // The title covers the whole card; the Play button sits above it.
          const title = p.open
            ? h('button', { class: 'ct', onclick: () => openWindow(p.open) }, p.name)
            : h('a', { class: 'ct', ...linkAttrs(p.url || '#', p.external) }, p.name);
          return h('article', { class: 'card' },
            h('div', { class: 'cover' }, p.image ? h('img', { class: p.pixel ? 'px' : null, src: p.image, alt: '' }) : h('img', { class: 'ph', src: iconSrc(def.icon || 'folder'), alt: '' })),
            h('div', { class: 'ci' },
              title,
              p.description && h('p', { class: 'cd', title: p.description }, p.description),
              h('div', { class: 'cf' },
                h('div', { class: 'tags' }, (p.tags || []).map((t) => h('span', { class: 'tag' }, LANG_ICONS.has(langSlug(t)) && h('img', { src: `images/lang/${langSlug(t)}.svg`, alt: '' }), t))),
                p.play && h('a', { class: 'btn-link play', ...linkAttrs(p.play), 'aria-label': `Play ${p.name}` }, '▶ Play'))));
        }));
        status.textContent = `${shown.length} object(s)`;
      };
      let tabs = null;
      if (cats.length > 1) {
        const all = [null, ...cats];
        const lis = all.map((c) => h('li', { role: 'tab', 'aria-selected': c === null ? 'true' : 'false' },
          h('button', { onclick: () => { lis.forEach((li, i) => li.setAttribute('aria-selected', all[i] === c)); draw(c); } }, c || def.allLabel || 'All')));
        tabs = h('div', { class: 'tabs-wrap' }, h('menu', { role: 'tablist' }, lis), h('div', { class: 'tab-line' }));
      }
      draw(null);
      return h('div', {}, tabs, grid, h('div', { class: 'status-bar' }, status));
    },

    music(def, id) {
      const blocks = listFor(def, id);
      const count = blocks.reduce((n, b) => n + (b.items || []).length, 0);
      return h('div', { class: 'music' },
        blocks.map((b) => [
          h('p', { class: 'label' }, b.heading),
          h('div', { class: 'albums' }, (b.items || []).map((a) => h('a', { class: 'album', ...linkAttrs(a.url), title: [`${a.title} · ${a.artist}`, a.credit].filter(Boolean).join('\n') },
            h('div', { class: 'art' },
              h('img', { src: a.art, alt: '', width: 300, height: 300 }),
              a.platform && h('img', { class: 'badge', src: `images/platforms/${a.platform}.svg`, alt: a.platform })),
            h('span', { class: 'at' }, a.title),
            h('span', { class: 'aa' }, [a.artist, a.year, a.tracks && `${a.tracks} tracks`].filter(Boolean).join(' · '))))),
        ]),
        statusBar(`${count} object(s)`));
    },

    gallery(def, id) {
      const items = listFor(def, id);
      return h('div', {},
        def.caption && h('p', { class: 'hint' }, def.caption),
        h('div', { class: 'thumbs' }, items.map((it, i) =>
          h('button', { class: 'thumb', onclick: () => lightbox(items, i) },
            h('img', { src: it.src, alt: it.alt || it.caption || '', loading: 'lazy' }),
            it.caption && h('span', {}, it.caption)))),
        statusBar(`${items.length} object(s)`));
    },

    table(def, id) {
      const items = listFor(def, id).map((r) => ({ ...r, year: r.year || (r.date ? String(r.date).slice(0, 4) : '') }));
      const cols = { title: 'Title', venue: 'Published in', year: 'Year', ...(def.columns || {}) };
      const keys = ['title', 'venue', 'year'];
      let sortKey = 'year', dir = -1;
      const tbody = h('tbody');
      const ths = keys.map((k) => h('th', { onclick: () => { dir = sortKey === k ? -dir : (k === 'year' ? -1 : 1); sortKey = k; draw(); } }, cols[k], ' ', h('span', { class: 'arrow' })));
      const draw = () => {
        ths.forEach((th, i) => { th.querySelector('.arrow').textContent = keys[i] === sortKey ? (dir > 0 ? '▲' : '▼') : ''; });
        const rows = [...items].sort((a, b) => dir * String(a[sortKey] || '').localeCompare(String(b[sortKey] || ''), undefined, { numeric: true }));
        tbody.replaceChildren(...rows.map((r) => h('tr', {},
          h('td', {}, h('img', { src: iconSrc(r.icon || 'notepad'), alt: '' }), r.url && r.url !== '#' ? h('a', linkAttrs(r.url), r.title) : r.title),
          h('td', { class: 'v' }, r.venue || ''),
          h('td', { class: 'y' }, r.year))));
      };
      draw();
      return h('div', {},
        def.dirLabel && h('p', { class: 'dir' }, def.dirLabel),
        h('div', { class: 'sunken-panel' }, h('table', { class: 'dtable' }, h('thead', {}, h('tr', {}, ths)), tbody)),
        statusBar(`${items.length} object(s)`));
    },

    snake(def, id, w) { return snakeGame(w); },

    editor() { return editorPanel(); },
  };

  function openPost(slug) {
    openWindow('post:' + slug);
    history.replaceState(null, '', '#post/' + slug);
  }

  /* ---------- lightbox ---------- */
  function lightbox(items, start) {
    let i = start;
    const img = h('img', { alt: '' });
    const label = h('span');
    const title = h('div', { class: 'title-bar-text' });
    const show = () => {
      const it = items[i];
      img.src = it.src; img.alt = it.alt || it.caption || '';
      title.textContent = it.caption || it.src.split('/').pop();
      label.textContent = `${i + 1} / ${items.length}`;
    };
    const go = (d) => { i = (i + d + items.length) % items.length; show(); };
    const close = () => { removeEventListener('keydown', onKey, true); box.remove(); };
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
      else return;
      e.preventDefault(); e.stopPropagation();
    };
    const box = h('div', { class: 'lightbox', onclick: (e) => { if (e.target === box) close(); } },
      h('div', { class: 'window' },
        h('div', { class: 'title-bar' }, title, h('div', { class: 'title-bar-controls' }, h('button', { 'aria-label': 'Close', onclick: close }))),
        h('div', { class: 'window-body' }, img,
          h('div', { class: 'lb-nav' },
            h('button', { onclick: () => go(-1) }, '< Back'), label, h('button', { onclick: () => go(1) }, 'Next >')))));
    show();
    document.body.append(box);
    addEventListener('keydown', onKey, true);
  }

  /* ---------- snake ---------- */
  function snakeGame(w) {
    const COLS = 20, ROWS = 20, CELL = 14;
    const canvas = h('canvas', { width: COLS * CELL, height: ROWS * CELL });
    const ctx = canvas.getContext('2d');
    const msg = h('p', { class: 'msg' }, 'Press ↑↓←→ or WASD to start');
    const scoreF = h('p', { class: 'status-bar-field' });
    const hiF = h('p', { class: 'status-bar-field' });
    let hi = Number(localStorage.getItem(LS_HISCORE)) || 0;
    let s, timer = null;

    const reset = () => {
      s = { snake: [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }], dir: { x: 1, y: 0 }, queue: [], food: { x: 15, y: 10 }, score: 0, over: false, started: false };
      msg.textContent = 'Press ↑↓←→ or WASD to start'; msg.classList.remove('over');
      clearInterval(timer); timer = null;
      draw(); updateScore();
    };
    const updateScore = () => { scoreF.textContent = `Score: ${s.score}`; hiF.textContent = `High: ${hi}`; };
    const css = getComputedStyle(document.documentElement);
    const col = (name) => css.getPropertyValue(name).trim();
    const draw = () => {
      ctx.fillStyle = col('--paper'); ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = col('--face'); ctx.lineWidth = 0.5;
      for (let i = 0; i <= COLS; i++) { ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, ROWS * CELL); ctx.stroke(); }
      for (let i = 0; i <= ROWS; i++) { ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(COLS * CELL, i * CELL); ctx.stroke(); }
      s.snake.forEach((p, i) => { ctx.fillStyle = i === 0 ? col('--ink') : col('--accent'); ctx.fillRect(p.x * CELL + 1, p.y * CELL + 1, CELL - 2, CELL - 2); });
      ctx.fillStyle = col('--danger'); ctx.fillRect(s.food.x * CELL + 2, s.food.y * CELL + 2, CELL - 4, CELL - 4);
    };
    const placeFood = () => {
      let f;
      do f = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
      while (s.snake.some((p) => p.x === f.x && p.y === f.y));
      s.food = f;
    };
    const tick = () => {
      if (s.queue.length) s.dir = s.queue.shift();
      const head = { x: s.snake[0].x + s.dir.x, y: s.snake[0].y + s.dir.y };
      const hitsSelf = s.snake.slice(0, -1).some((p) => p.x === head.x && p.y === head.y);
      if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS || hitsSelf) {
        s.over = true; clearInterval(timer); timer = null;
        msg.textContent = 'Game Over — press R (or New game) to restart'; msg.classList.add('over');
        if (s.score > hi) { hi = s.score; localStorage.setItem(LS_HISCORE, hi); updateScore(); }
        return;
      }
      s.snake.unshift(head);
      if (head.x === s.food.x && head.y === s.food.y) { s.score++; updateScore(); placeFood(); }
      else s.snake.pop();
      draw();
    };
    const steer = (d) => {
      if (s.over) return;
      const last = s.queue.length ? s.queue[s.queue.length - 1] : s.dir;
      if ((d.x === -last.x && d.y === -last.y) || (d.x === last.x && d.y === last.y)) { if (!s.started) start(); return; }
      if (s.queue.length < 3) s.queue.push(d);
      if (!s.started) start();
    };
    const start = () => { s.started = true; msg.textContent = ''; timer = setInterval(tick, 140); };
    const DIRS = { ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] };

    w.onKey = (e) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === 'r' && s.over) { reset(); return; }
      const d = DIRS[k];
      if (!d) return;
      e.preventDefault();
      steer({ x: d[0], y: d[1] });
    };
    w.onClose = () => clearInterval(timer);
    // pause when minimized
    const obs = new MutationObserver(() => {
      if (w.el.hidden && timer) { clearInterval(timer); timer = null; s.started = false; msg.textContent = 'Paused — press a direction to continue'; }
    });
    obs.observe(w.el, { attributes: true, attributeFilter: ['hidden'] });

    const pad = (label, d) => h('button', { onclick: () => steer({ x: d[0], y: d[1] }), 'aria-label': label }, label);
    reset();
    return h('div', { class: 'snake' },
      canvas, msg,
      h('div', { class: 'dpad' },
        h('span', { class: 'sp' }), pad('↑', [0, -1]), h('span', { class: 'sp' }),
        pad('←', [-1, 0]), h('button', { onclick: reset, 'aria-label': 'New game' }, '↺'), pad('→', [1, 0]),
        h('span', { class: 'sp' }), pad('↓', [0, 1]), h('span', { class: 'sp' })),
      h('div', { class: 'status-bar', style: { width: '100%' } }, scoreF, hiF, h('p', { class: 'status-bar-field' }, h('button', { onclick: reset, style: { minHeight: '16px', minWidth: '0', padding: '0 6px' } }, 'New game'))));
  }

  /* ---------- control panel (?edit) ---------- */
  function editorPanel() {
    const ta = h('textarea', { spellcheck: 'false' });
    ta.value = JSON.stringify(SITE, null, 2);
    const status = h('p', { class: 'status-bar-field' }, localPreview ? 'Showing your local preview (not yet in data.js).' : 'Showing data.js.');
    const parse = () => {
      try { return JSON.parse(ta.value); }
      catch (e) { status.textContent = 'JSON error: ' + e.message; return null; }
    };
    const apply = () => {
      const data = parse(); if (!data) return;
      localStorage.setItem(LS_DATA, JSON.stringify(data));
      location.reload();
    };
    const download = () => {
      const data = parse(); if (!data) return;
      const text = '/* Generated by the Control Panel. Edit by hand or with index.html?edit */\nwindow.SITE = ' + JSON.stringify(data, null, 2) + ';\n';
      const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/javascript' })), download: 'data.js' });
      document.body.append(a); a.click(); a.remove();
      status.textContent = 'Downloaded data.js: replace the one next to index.html with it.';
    };
    const reset = () => {
      if (!confirm('Throw away the local preview and go back to data.js?')) return;
      localStorage.removeItem(LS_DATA);
      location.reload();
    };
    return h('div', { class: 'editor' },
      h('p', {}, 'Edit everything below (JSON). ', h('b', {}, 'Apply'), ' previews it in this browser only. ',
        h('b', {}, 'Download data.js'), ' gives you the file to put next to index.html. Images go in the images/ folder.'),
      ta,
      h('div', { class: 'row' },
        h('button', { class: 'default', onclick: apply }, 'Apply'),
        h('button', { onclick: download }, 'Download data.js'),
        h('button', { onclick: reset, disabled: !localPreview }, 'Reset to data.js')),
      h('div', { class: 'status-bar' }, status));
  }

  /* ---------- desktop icons ---------- */
  const desktopItems = [...(SITE.desktop || [])];
  if (EDIT) desktopItems.push({ label: 'Control Panel', icon: 'settings', open: 'controlpanel' });

  function activate(item) {
    if (item.open) openWindow(item.open);
  }
  for (const item of desktopItems) {
    const kids = [h('img', { src: iconSrc(item.icon), alt: '' }), h('span', {}, item.label)];
    const el = item.href
      ? h('a', { class: 'd-icon', ...linkAttrs(item.href, item.external) }, kids)
      : h('button', { class: 'd-icon', onclick: () => activate(item) }, kids);
    el.addEventListener('pointerdown', () => {
      iconsEl.querySelectorAll('.selected').forEach((n) => n.classList.remove('selected'));
      el.classList.add('selected');
    });
    iconsEl.append(el);
  }
  desktop.addEventListener('pointerdown', (e) => {
    if (e.target === desktop || e.target === iconsEl) iconsEl.querySelectorAll('.selected').forEach((n) => n.classList.remove('selected'));
  });

  /* ---------- start menu ---------- */
  const sm = SITE.startMenu || {};
  const startBtn = $('#start-btn');
  const startMenu = $('#start-menu');
  $('#start-icon').src = iconSrc(sm.icon || 'start');
  $('#start-label').textContent = sm.label || 'Start';
  $('#start-banner-text').textContent = sm.banner || (SITE.owner && SITE.owner.name) || '';
  const startItems = $('#start-items');
  for (const item of desktopItems) {
    const kids = [h('img', { src: iconSrc(item.icon), alt: '' }), item.label];
    const node = item.href
      ? h('a', { role: 'menuitem', ...linkAttrs(item.href, item.external), onclick: () => toggleStart(false) }, kids)
      : h('button', { role: 'menuitem', onclick: () => { toggleStart(false); activate(item); } }, kids);
    startItems.append(h('li', {}, node));
  }
  if (sm.shutdown !== false) {
    startItems.append(h('li', { class: 'sep' }));
    startItems.append(h('li', {}, h('button', { role: 'menuitem', onclick: () => { toggleStart(false); $('#shutdown').hidden = false; } },
      h('img', { src: iconSrc('computer'), alt: '' }), 'Shut Down...')));
  }
  $('#shutdown').addEventListener('click', () => { $('#shutdown').hidden = true; });

  function toggleStart(force) {
    const open = force ?? startMenu.hidden;
    startMenu.hidden = !open;
    startBtn.setAttribute('aria-expanded', open);
    if (open) startItems.querySelector('button, a')?.focus();
  }
  startBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleStart(); });
  document.addEventListener('pointerdown', (e) => {
    if (!startMenu.hidden && !startMenu.contains(e.target) && !startBtn.contains(e.target)) toggleStart(false);
  });

  /* ---------- clock ---------- */
  const clock = $('#clock');
  const tick = () => {
    const d = new Date();
    clock.textContent = d.toLocaleTimeString(meta.lang || undefined, { hour: 'numeric', minute: '2-digit', hour12: meta.clock !== '24h' });
    clock.title = d.toLocaleDateString(meta.lang || undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };
  tick();
  setInterval(tick, 1000);
  $('#edit-flag').hidden = !localPreview;

  /* ---------- initial windows & deep links ---------- */
  for (const [id, def] of Object.entries(SITE.windows || {})) if (def.openOnLoad) openWindow(id, false);
  const fromHash = () => {
    const m = location.hash.match(/^#post\/(.+)$/);
    if (m) openWindow('post:' + decodeURIComponent(m[1]));
    const o = location.hash.match(/^#open=(.+)$/);
    if (o) o[1].split(',').forEach((id) => openWindow(decodeURIComponent(id)));
  };
  fromHash();
  addEventListener('hashchange', fromHash);
  if (EDIT && !localPreview) openWindow('controlpanel');
})();

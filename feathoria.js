/* ======================================================================
   FEATHORIA — COMPLETE READER ENGINE
   Poems & Quotes | Search | Personal Library | Notes | Collections
   Reader Controls | Ambient Sound | Read Aloud | Keepsake Cards | Backup
   ====================================================================== */
(() => {
  'use strict';

  const PAGE_KIND = document.body?.dataset.contentType ||
    (location.pathname.toLowerCase().includes('iquotes') ? 'quote' : 'poem');

  const SHOW_NUMBERS_FOR_QUOTES = true;
  const SHOW_NUMBERS_FOR_POEMS = true;
  const SHOW_SECTION_COUNTS = true;

  const STORAGE = {
    library: 'feathoria_library_v2',
    legacy: 'feathoria_library_v1',
    theme: 'feathoria_theme_v2',
    prefs: 'feathoria_reader_prefs_v1'
  };

  const THEMES = ['dark', 'light', 'sepia'];

  const FONTS = [
    { label: 'Lora Serif', value: '"Lora", Georgia, serif' },
    { label: 'Playfair Editorial', value: '"Playfair Display", Georgia, serif' },
    { label: 'Clean Sans', value: '"DM Sans", system-ui, sans-serif' }
  ];

  const ITEM_SELECTOR = '.poem, .chapter, .quote-card';

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  const safeJSON = (value, fallback) => {
    try {
      const parsed = JSON.parse(value);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  };

  const clampFontSize = v => Math.max(0.85, Math.min(1.65, Number(v) || 1.12));
  const clampLineHeight = v => Math.max(1.5, Math.min(2.6, Number(v) || 2));

  const state = {
    current: null,
    savedOnly: false,
    focus: false,
    lastFocus: null,
    libraryFocus: null,
    fontSize: 1.12,
    lineHeight: 2,
    fontIndex: 0,
    searchTimer: null,
    toastTimer: null,
    libraryView: 'recent'
  };

  function freshLibrary() {
    return {
      saved: [],
      liked: [],
      notes: {},
      collections: {},
      snapshots: {},
      history: [],
      stats: { opened: 0, days: [] }
    };
  }

  function loadLibrary() {
    let raw = '';
    try {
      raw = localStorage.getItem(STORAGE.library) ||
        localStorage.getItem(STORAGE.legacy) || '';
    } catch {}

    const parsed = safeJSON(raw, {});
    const base = freshLibrary();

    return {
      saved: Array.isArray(parsed.saved) ? [...new Set(parsed.saved.filter(Boolean))] : [],
      liked: Array.isArray(parsed.liked) ? [...new Set(parsed.liked.filter(Boolean))] : [],
      notes: parsed.notes && typeof parsed.notes === 'object' ? { ...parsed.notes } : {},
      collections: parsed.collections && typeof parsed.collections === 'object' ? { ...parsed.collections } : {},
      snapshots: parsed.snapshots && typeof parsed.snapshots === 'object' ? { ...parsed.snapshots } : {},
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 50) : [],
      stats: parsed.stats && typeof parsed.stats === 'object'
        ? {
            opened: Number(parsed.stats.opened) || 0,
            days: Array.isArray(parsed.stats.days) ? parsed.stats.days : []
          }
        : base.stats
    };
  }

  let library = loadLibrary();

  function saveLibrary() {
    try {
      localStorage.setItem(STORAGE.library, JSON.stringify(library));
    } catch {
      toast('Storage is full. Export a backup or remove some notes.');
    }
  }

  function loadPrefs() {
    let raw = '';
    try {
      raw = localStorage.getItem(STORAGE.prefs) || '';
    } catch {}
    return safeJSON(raw, {});
  }

  function savePrefs(obj) {
    try {
      localStorage.setItem(STORAGE.prefs, JSON.stringify({ ...loadPrefs(), ...obj }));
    } catch {}
  }

  function toast(msg) {
    const el = $('#toast');
    if (!el) return;

    el.textContent = String(msg);
    el.classList.add('show');

    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function cleanText(el) {
    return (el?.innerText || el?.textContent || '')
      .replace(/\u00a0/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function titleOf(el) {
    return cleanText($('.title', el)) ||
      (el.classList.contains('quote-card')
        ? cleanText($('p', el)).slice(0, 70)
        : 'Untitled');
  }

  function authorOf(el) {
    return cleanText($('.author, .quote-author', el))
      .replace(/^by\s+/i, '')
      .replace(/^[—–-]\s*/, '');
  }

  function textOf(el) {
    if (el.classList.contains('quote-card')) {
      return cleanText($('p', el));
    }

    return $$('p:not(.author):not(.subtitle)', el)
      .map(cleanText)
      .filter(Boolean)
      .join('\n\n');
  }

  function categoryOf(el) {
    return cleanText(
      el.closest('.accordion-item')?.querySelector('.accordion-trigger span:first-child') ||
      el.closest('.accordion-item h3') ||
      null
    ) || 'Collection';
  }

  function recordOf(el) {
    const text = textOf(el);
    const words = text.split(/\s+/).filter(Boolean).length;

    return {
      id: el.dataset.itemId || '',
      title: titleOf(el),
      author: authorOf(el),
      text,
      category: categoryOf(el),
      kind: el.classList.contains('quote-card') ? 'Quote' : 'Poem',
      words,
      readMins: Math.max(1, Math.ceil(words / 160))
    };
  }

  function slug(str) {
    return (str || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 75) || 'item';
  }

  function makeId(el, i) {
    const d = recordOf(el);
    const base = slug(`${d.title}-${d.author}`);
    return `${PAGE_KIND}-${base || i}`;
  }

  function getById(id) {
    if (!id) return null;
    try {
      return $(`[data-item-id="${CSS.escape(id)}"]`);
    } catch {
      return $$('[data-item-id]').find(el => el.dataset.itemId === id) || null;
    }
  }

  function byIdAll(id) {
    if (!id) return [];
    try {
      return $$(`[data-item-id="${CSS.escape(id)}"]`);
    } catch {
      return $$('[data-item-id]').filter(el => el.dataset.itemId === id);
    }
  }

  function button(text, action, active = false) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.dataset.action = action;
    if (active) b.classList.add('is-active');
    return b;
  }

  /* ---------- Ambient audio ---------- */

  const Ambient = (() => {
    let ctx = null;
    let source = null;
    let gain = null;

    function stop() {
      try { source?.stop(); } catch {}
      try { source?.disconnect(); gain?.disconnect(); } catch {}
      source = null;
      gain = null;
    }

    function buffer(type) {
      const rate = ctx.sampleRate || 44100;
      const length = rate * 3;
      const b = ctx.createBuffer(1, length, rate);
      const a = b.getChannelData(0);

      let last = 0;
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

      for (let i = 0; i < length; i++) {
        const w = Math.random() * 2 - 1;

        if (type === 'rain') {
          b0 = 0.99886 * b0 + w * 0.0555179;
          b1 = 0.99332 * b1 + w * 0.0750759;
          b2 = 0.969 * b2 + w * 0.153852;
          b3 = 0.8665 * b3 + w * 0.3104856;
          b4 = 0.55 * b4 + w * 0.5329522;
          b5 = -0.7616 * b5 - w * 0.016898;
          a[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.04;
          b6 = w * 0.115926;
        } else if (type === 'fire') {
          last = (last + 0.015 * w) / 1.015;
          a[i] = last * 0.22 + (Math.random() > 0.9986 ? (Math.random() * 0.48 - 0.24) : 0);
        } else {
          last = (last + 0.02 * w) / 1.02;
          a[i] = last * 0.25;
        }
      }

      return b;
    }

    async function start(type) {
      stop();
      if (!type || type === 'off') return;

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        toast('Ambient sound is unsupported.');
        return;
      }

      try {
        ctx = ctx || new AudioCtx();
        if (ctx.state === 'suspended') await ctx.resume();

        source = ctx.createBufferSource();
        source.buffer = buffer(type);
        source.loop = true;

        gain = ctx.createGain();
        gain.gain.value = 0.24;

        source.connect(gain);
        gain.connect(ctx.destination);
        source.start();

        toast(`Ambient sound: ${type}`);
      } catch {
        toast('Could not start ambient sound.');
      }
    }

    return { start, stop };
  })();

  /* ---------- Read aloud ---------- */

  const Narrator = (() => {
    let active = false;

    function sync() {
      const b = $('#modal-listen');
      if (!b) return;
      b.textContent = active ? '⏹ Stop' : '▶ Listen';
      b.classList.toggle('is-active', active);
    }

    function stop() {
      try { speechSynthesis?.cancel(); } catch {}
      active = false;
      sync();
    }

    function toggle(d) {
      if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) {
        toast('Read aloud is unavailable.');
        return;
      }

      if (active) {
        stop();
        return;
      }

      stop();

      const u = new SpeechSynthesisUtterance(
        `${d.title}. ${d.author ? `By ${d.author}. ` : ''}${d.text}`
      );
      u.rate = 0.92;
      u.onend = stop;
      u.onerror = stop;

      active = true;
      sync();
      speechSynthesis.speak(u);
    }

    return { toggle, stop };
  })();

  /* ---------- IDs, numbering, and item actions ---------- */

  function ensureAuthor(el) {
    if (!el.matches('.poem, .chapter') || $('.author', el)) return;

    const acc = el.closest('#author .accordion-item');
    const name =
      acc?.querySelector('.accordion-trigger span:first-child')?.textContent.trim() ||
      acc?.querySelector('h3')?.textContent.trim();

    if (!name) return;

    const p = document.createElement('p');
    p.className = 'author';
    p.textContent = `By ${name}`;

    const t = $('.title', el);
    if (t?.nextSibling) t.parentNode.insertBefore(p, t.nextSibling);
    else el.prepend(p);
  }

  function normalizeQuotes() {
    if (PAGE_KIND !== 'quote') return;

    $$('.accordion-content').forEach(box => {
      [...box.children].forEach(child => {
        if (child.tagName !== 'P' || !cleanText(child) || child.closest('.quote-card')) return;

        const raw = cleanText(child);
        const match = raw.match(/\s+[—–-]\s+([^—–-]{2,90})$/);
        const card = document.createElement('article');
        card.className = 'quote-card';
        const p = document.createElement('p');

        if (match) {
          p.textContent = raw.slice(0, match.index).trim();
          const a = document.createElement('span');
          a.className = 'quote-author';
          a.textContent = `— ${match[1].trim()}`;
          card.append(p, a);
        } else {
          p.textContent = raw;
          card.append(p);
        }

        child.replaceWith(card);
      });
    });
  }

  function addNoteBadge(el, id) {
    const note = library.notes[id];
    const old = $('.note-badge', el);

    if (!note) {
      old?.remove();
      return;
    }

    const badge = old || document.createElement('div');
    badge.className = 'note-badge';
    badge.textContent = `✎ Note: ${note}`;

    if (!old) {
      el.insertBefore(badge, $('.content-actions', el) || null);
    }
  }

  function addItemNumber(el, indexNumber) {
    const isQuote = el.classList.contains('quote-card');
    const shouldShow = isQuote ? SHOW_NUMBERS_FOR_QUOTES : SHOW_NUMBERS_FOR_POEMS;
    const existing = $('.item-number', el);

    if (!shouldShow) {
      existing?.remove();
      return;
    }

    const numEl = existing || document.createElement('span');
    numEl.className = 'item-number';
    numEl.textContent = `#${indexNumber}`;

    if (!existing) {
      el.prepend(numEl);
    }
  }

  function decorate(el, indexNumber = 1) {
    const id = el.dataset.itemId;
    const d = recordOf(el);

    addItemNumber(el, indexNumber);

    if ($('.content-actions', el)) return;

    if (d.kind === 'Poem' && d.words > 40 && !$('.item-meta-strip', el)) {
      const m = document.createElement('div');
      m.className = 'item-meta-strip';
      m.textContent = `${d.words} words · ${d.readMins} min read`;
      $('.author', el)?.after(m);
    }

    const actions = document.createElement('div');
    actions.className = 'content-actions';

    actions.append(
      button('↗ Read', 'open'),
      button(library.liked.includes(id) ? '♥ Liked' : '♡ Like', 'like', library.liked.includes(id)),
      button(library.saved.includes(id) ? '✓ Saved' : '＋ Save', 'save', library.saved.includes(id)),
      button('⧉ Copy', 'copy'),
      button('↓ Card', 'card')
    );

    el.append(actions);
    addNoteBadge(el, id);
  }

  function decorateAll() {
    normalizeQuotes();

    let n = 0;
    const seen = new Map();
    const quoteCounters = new WeakMap();
    const poemCounters = new WeakMap();

    $$(ITEM_SELECTOR).forEach(el => {
      ensureAuthor(el);

      const baseId = el.dataset.itemId || makeId(el, n++);
      const count = (seen.get(baseId) || 0) + 1;
      seen.set(baseId, count);

      el.dataset.itemId = count > 1 ? `${baseId}-${count}` : baseId;

      const container = el.closest('.accordion-item, .accordion-content, .section-content') || document.body;
      const map = el.classList.contains('quote-card') ? quoteCounters : poemCounters;
      const nextIndex = (map.get(container) || 0) + 1;
      map.set(container, nextIndex);

      decorate(el, nextIndex);
    });

    refreshAccordionCounts();
    updateSavedCount();
    dailySpotlight();
  }

  function dailySpotlight() {
    const hero = $('.hero');
    const all = $$('[data-item-id]');

    if (!hero || !all.length || $('#daily-spotlight')) return;

    const now = new Date();
    const day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    const pick = all[(now.getFullYear() * 1000 + day) % all.length];
    const d = recordOf(pick);

    const aside = document.createElement('aside');
    aside.id = 'daily-spotlight';
    aside.className = 'daily-spotlight';

    const meta = document.createElement('div');
    meta.className = 'daily-meta';

    const badge = document.createElement('span');
    badge.className = 'daily-badge';
    badge.textContent = `✦ ${d.kind} of the Day`;

    const title = document.createElement('h3');
    title.className = 'daily-title';
    title.textContent = d.title + (d.author ? ` — ${d.author}` : '');

    const excerpt = document.createElement('p');
    excerpt.className = 'daily-excerpt';
    excerpt.textContent = d.text.replace(/\n+/g, ' / ');

    const open = document.createElement('button');
    open.className = 'tool-btn';
    open.type = 'button';
    open.textContent = 'Read now →';
    open.addEventListener('click', () => openReader(pick));

    meta.append(badge, title, excerpt);
    aside.append(meta, open);
    hero.after(aside);
  }

  /* ---------- Personal library ---------- */

  function snapshot(id) {
    const el = getById(id);
    if (el) library.snapshots[id] = { ...recordOf(el), id };
  }

  function recordRead(id) {
    if (!id) return;
    snapshot(id);

    const date = new Date();
    const day = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

    library.history = [
      { id, at: Date.now() },
      ...(library.history || []).filter(x => x.id !== id)
    ].slice(0, 50);

    library.stats = library.stats || { opened: 0, days: [] };
    library.stats.opened = (Number(library.stats.opened) || 0) + 1;
    library.stats.days = [...new Set([day, ...(library.stats.days || [])])].slice(0, 365);

    saveLibrary();
  }

  function updateSavedCount() {
    const el = $('#saved-count');
    if (el) el.textContent = String(library.saved.length);
  }

  function syncItem(id) {
    const liked = library.liked.includes(id);
    const saved = library.saved.includes(id);

    byIdAll(id).forEach(el => {
      $$('[data-action="like"], [data-action="save"]', el).forEach(b => {
        const isLike = b.dataset.action === 'like';
        b.textContent = isLike
          ? (liked ? '♥ Liked' : '♡ Like')
          : (saved ? '✓ Saved' : '＋ Save');
        b.classList.toggle('is-active', isLike ? liked : saved);
      });

      addNoteBadge(el, id);
    });

    if (state.current?.id === id && $('#modal-save')) {
      $('#modal-save').textContent = saved ? '✓ Saved' : '＋ Save';
    }

    updateSavedCount();
  }

  function toggleList(which, id) {
    if (!id) return;
    const list = library[which];
    const idx = list.indexOf(id);

    snapshot(id);

    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);

    saveLibrary();
    syncItem(id);

    if (state.savedOnly && which === 'saved') filters();

    toast(which === 'saved'
      ? (idx >= 0 ? 'Removed from saved.' : 'Saved.')
      : (idx >= 0 ? 'Like removed.' : 'Liked.'));
  }

  function addToCollection(id, name) {
    const n = String(name || '').trim().slice(0, 60);
    if (!n || !id) return;

    library.collections[n] = library.collections[n] || [];
    if (!library.collections[n].includes(id)) {
      library.collections[n].push(id);
    }

    snapshot(id);
    saveLibrary();
    renderLibrary('collections');
    toast(`Added to “${n}”.`);
  }

  function createCollection() {
    const name = prompt('Name your collection (e.g. Night thoughts):');
    if (!name?.trim()) return;

    const n = name.trim().slice(0, 60);
    if (library.collections[n]) {
      toast('That collection already exists.');
      return;
    }

    library.collections[n] = [];
    saveLibrary();
    renderLibrary('collections');
    toast('Collection created.');
  }

  function addCurrentToCollection() {
    if (!state.current) {
      toast('Open an item first.');
      return;
    }

    const names = Object.keys(library.collections);
    const name = prompt(
      `Add to a collection. Existing: ${names.join(', ') || '(none)'}\n\nEnter collection name:`
    );

    if (name) addToCollection(state.current.id, name);
  }

  /* ---------- Reader and modal ---------- */

  function updateReaderMetrics() {
    const metrics = $('.reader-metrics', $('.modal-panel') || document);
    if (!metrics || !state.current) return;
    metrics.textContent =
      `${state.current.words} words · ~${state.current.readMins} min read · ${Math.round((state.fontSize / 1.12) * 100)}%`;
  }

  function applyTypography() {
    const font = FONTS[state.fontIndex] || FONTS[0];

    document.documentElement.style.setProperty('--reader-font-size', `${state.fontSize}rem`);
    document.documentElement.style.setProperty('--reader-line-height', String(state.lineHeight));
    document.documentElement.style.setProperty('--reader-font-family', font.value);

    const body = $('#modal-body');
    if (body) {
      body.style.fontSize = `${state.fontSize}rem`;
      body.style.lineHeight = String(state.lineHeight);
      body.style.fontFamily = font.value;
    }

    const select = $('#reader-font-select');
    if (select) select.value = String(state.fontIndex);

    const fontBtn = $('#reader-font-btn');
    if (fontBtn) {
      fontBtn.textContent = `Aa ${font.label.split(' ')[0]}`;
      fontBtn.title = `Typeface: ${font.label}`;
    }

    $('#line-toggle')?.classList.toggle('is-active', state.lineHeight > 2.1);
    updateReaderMetrics();
  }

  function buildModalControls() {
    const panel = $('.modal-panel');
    if (!panel || $('#modal-note-input')) return;

    const kicker = $('.modal-kicker', panel);
    if (kicker) {
      const top = document.createElement('div');
      top.className = 'modal-top-bar';
      kicker.replaceWith(top);

      const ctr = document.createElement('div');
      ctr.className = 'reader-controls';
      ctr.innerHTML = `
        <button id="font-dec" type="button" aria-label="Decrease text size">A−</button>
        <button id="font-inc" type="button" aria-label="Increase text size">A+</button>
        <button id="line-toggle" type="button">↕ Spacing</button>
        <select id="reader-font-select" class="reader-font-select" aria-label="Reading font">
          <option value="0">Lora Serif</option>
          <option value="1">Playfair Editorial</option>
          <option value="2">Clean Sans</option>
        </select>
        <button id="reader-font-btn" type="button">Aa</button>
        <button id="reader-reset-btn" type="button">↺</button>
        <button id="modal-prev" type="button" aria-label="Previous item">←</button>
        <button id="modal-next" type="button" aria-label="Next item">→</button>
      `;

      top.append(kicker, ctr);
    }

    const body = $('#modal-body');
    if (body) {
      const notes = document.createElement('div');
      notes.className = 'modal-note-box';
      notes.innerHTML = `
        <label for="modal-note-input">✎ Personal Margin Note (saved locally)</label>
        <textarea id="modal-note-input" placeholder="Write a reflection or a line that stayed with you..."></textarea>
        <button id="modal-collection-add" class="tool-btn" type="button">＋ Add to a collection</button>
      `;
      body.after(notes);

      const studio = document.createElement('div');
      studio.className = 'card-studio';
      studio.innerHTML = `
        <span>Keepsake Card:</span>
        <select id="card-style-select" aria-label="Card theme">
          <option value="midnight">Midnight Velvet</option>
          <option value="parchment">Aged Parchment</option>
          <option value="botanical">Botanical Mist</option>
          <option value="ivory">Minimalist Ivory</option>
        </select>
        <select id="card-ratio-select" aria-label="Card size">
          <option value="auto">Auto-fit</option>
          <option value="square">Square (1:1)</option>
          <option value="story">Story (9:16)</option>
        </select>
      `;
      notes.after(studio);
    }

    const actions = $('.modal-actions', panel);
    if (actions && !$('#modal-listen')) {
      const b = button('▶ Listen', 'listen');
      b.id = 'modal-listen';
      actions.prepend(b);
    }

    const prefs = loadPrefs();
    state.fontSize = clampFontSize(prefs.fontSize);
    state.lineHeight = clampLineHeight(prefs.lineHeight);
    state.fontIndex = FONTS[prefs.fontIndex] ? Number(prefs.fontIndex) : 0;

    applyTypography();

    $('#font-dec')?.addEventListener('click', () => changeFontSize(-0.08));
    $('#font-inc')?.addEventListener('click', () => changeFontSize(0.08));

    $('#line-toggle')?.addEventListener('click', () => {
      state.lineHeight = state.lineHeight <= 2.1 ? 2.35 : 2;
      applyTypography();
      savePrefs({ lineHeight: state.lineHeight });
    });

    $('#reader-font-select')?.addEventListener('change', e => {
      state.fontIndex = Number(e.target.value) || 0;
      applyTypography();
      savePrefs({ fontIndex: state.fontIndex });
    });

    $('#reader-font-btn')?.addEventListener('click', () => {
      state.fontIndex = (state.fontIndex + 1) % FONTS.length;
      applyTypography();
      savePrefs({ fontIndex: state.fontIndex });
    });

    $('#reader-reset-btn')?.addEventListener('click', () => {
      state.fontSize = 1.12;
      state.lineHeight = 2;
      state.fontIndex = 0;
      applyTypography();
      savePrefs({
        fontSize: state.fontSize,
        lineHeight: state.lineHeight,
        fontIndex: state.fontIndex
      });
      toast('Reader settings reset.');
    });

    $('#modal-prev')?.addEventListener('click', () => stepReader(-1));
    $('#modal-next')?.addEventListener('click', () => stepReader(1));
    $('#modal-listen')?.addEventListener('click', () => state.current && Narrator.toggle(state.current));

    $('#modal-note-input')?.addEventListener('input', e => {
      if (!state.current) return;
      const v = e.target.value.trim();

      if (v) library.notes[state.current.id] = v;
      else delete library.notes[state.current.id];

      snapshot(state.current.id);
      saveLibrary();
      syncItem(state.current.id);
    });

    $('#modal-collection-add')?.addEventListener('click', addCurrentToCollection);
  }

  function changeFontSize(delta) {
    state.fontSize = clampFontSize(+(state.fontSize + delta).toFixed(2));
    applyTypography();
    savePrefs({ fontSize: state.fontSize });
  }

  function syncBodyScroll() {
    const anyOpen = Boolean(
      $('#reading-modal')?.classList.contains('open') ||
      $('#feathoria-library-panel')?.classList.contains('open')
    );
    document.body.style.overflow = anyOpen ? 'hidden' : '';
  }

  function openReader(el, { captureFocus = true } = {}) {
    if (!el) return;

    Narrator.stop();

    if (captureFocus && document.activeElement instanceof HTMLElement) {
      state.lastFocus = document.activeElement;
    }

    const d = recordOf(el);
    state.current = { ...d, id: el.dataset.itemId };
    recordRead(state.current.id);

    $('#modal-prev')?.removeAttribute('disabled');
    $('#modal-next')?.removeAttribute('disabled');

    if ($('#modal-title')) $('#modal-title').textContent = d.title;
    if ($('#modal-author')) $('#modal-author').textContent = d.author ? `— ${d.author}` : d.category;
    if ($('#modal-body')) $('#modal-body').textContent = d.text;
    if ($('#modal-save')) $('#modal-save').textContent = library.saved.includes(d.id) ? '✓ Saved' : '＋ Save';

    const note = $('#modal-note-input');
    if (note) note.value = library.notes[d.id] || '';

    const modal = $('#reading-modal');
    modal?.classList.add('open');
    modal?.setAttribute('aria-hidden', 'false');
    syncBodyScroll();

    const panel = $('.modal-panel');
    if (panel) {
      panel.scrollTop = 0;

      let progress = $('.modal-progress', panel);
      if (!progress) {
        progress = document.createElement('div');
        progress.className = 'modal-progress';
        panel.prepend(progress);
      }
      progress.style.width = '0%';

      let metrics = $('.reader-metrics', panel);
      if (!metrics) {
        metrics = document.createElement('div');
        metrics.className = 'reader-metrics';
        $('#modal-body')?.before(metrics);
      }
    }

    applyTypography();
    $('#modal-close')?.focus();
  }

  function closeReader() {
    Narrator.stop();

    const modal = $('#reading-modal');
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');

    syncBodyScroll();
    state.current = null;

    if (state.lastFocus && document.contains(state.lastFocus)) {
      state.lastFocus.focus();
    }
    state.lastFocus = null;
  }

  function stepReader(delta) {
    if (!state.current) return;

    const list = visibleItems();
    const idx = list.findIndex(el => el.dataset.itemId === state.current.id);

    if (list.length) {
      const nextIdx = idx >= 0 ? (idx + delta + list.length) % list.length : 0;
      openReader(list[nextIdx], { captureFocus: false });
    }
  }

  /* ---------- Personal Library panel ---------- */

  function ensureLibraryPanel() {
    if ($('#feathoria-library-panel')) return;

    const panel = document.createElement('div');
    panel.id = 'feathoria-library-panel';
    panel.className = 'feathoria-library-overlay';

    panel.innerHTML = `
      <section class="feathoria-library" role="dialog" aria-modal="true"
        aria-labelledby="feathoria-library-title">

        <header class="library-header">
          <div>
            <p class="eyebrow">YOUR QUIET CORNER</p>
            <h2 id="feathoria-library-title">Personal Library</h2>
          </div>
          <button type="button" class="library-close" aria-label="Close">×</button>
        </header>

        <nav class="library-tabs" aria-label="Library views">
          <button type="button" data-library-view="recent">Recent</button>
          <button type="button" data-library-view="saved">Saved</button>
          <button type="button" data-library-view="liked">Liked</button>
          <button type="button" data-library-view="collections">Collections</button>
          <button type="button" data-library-view="notes">Notes</button>
        </nav>

        <div class="library-stats" id="library-stats"></div>
        <div class="library-content" id="library-content"></div>

        <footer class="library-footer">
          <button id="library-create-collection" type="button">＋ New collection</button>
          <button id="library-backup" type="button">Backup</button>
          <button id="library-import" type="button">Restore</button>
          <input id="library-import-file" type="file"
            accept="application/json,.json" hidden>
        </footer>
      </section>
    `;

    document.body.append(panel);

    panel.addEventListener('click', e => {
      if (e.target === panel) closeLibrary();
    });

    $('.library-close', panel)?.addEventListener('click', closeLibrary);

    $$('[data-library-view]', panel).forEach(b =>
      b.addEventListener('click', () => renderLibrary(b.dataset.libraryView))
    );

    $('#library-create-collection', panel)?.addEventListener('click', createCollection);
    $('#library-backup', panel)?.addEventListener('click', exportBackup);
    $('#library-import', panel)?.addEventListener('click', () =>
      $('#library-import-file', panel)?.click()
    );
    $('#library-import-file', panel)?.addEventListener('change', importBackup);
  }

  function openLibrary(view = 'recent') {
    ensureLibraryPanel();

    state.libraryFocus = document.activeElement;

    const panel = $('#feathoria-library-panel');
    panel.classList.add('open');
    syncBodyScroll();

    renderLibrary(view);
    $('.library-close', panel)?.focus();
  }

  function closeLibrary() {
    const p = $('#feathoria-library-panel');
    p?.classList.remove('open');

    syncBodyScroll();

    if (state.libraryFocus && document.contains(state.libraryFocus)) {
      state.libraryFocus.focus();
    }
    state.libraryFocus = null;
  }

  function renderLibrary(view = 'recent') {
    const p = $('#feathoria-library-panel');
    if (!p) return;

    state.libraryView = view;

    $$('[data-library-view]', p).forEach(b =>
      b.classList.toggle('active', b.dataset.libraryView === view)
    );

    const stats = $('#library-stats');
    const root = $('#library-content');

    if (stats) {
      stats.textContent =
        `${library.stats?.opened || 0} opens · ` +
        `${(library.stats?.days || []).length} reading days · ` +
        `${library.saved.length} saved`;
    }

    if (!root) return;
    root.replaceChildren();

    function row(id, subtitle = '') {
      const el = getById(id);
      const d = el ? recordOf(el) : library.snapshots[id];
      if (!d) return null;

      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'library-entry';

      const title = document.createElement('strong');
      title.textContent = d.title;

      const meta = document.createElement('span');
      meta.textContent = [d.author || d.category, subtitle].filter(Boolean).join(' · ');

      b.append(title, meta);
      b.addEventListener('click', () => navigate(id));
      return b;
    }

    let ids = [];
    if (view === 'recent') ids = (library.history || []).map(x => x.id);
    else if (view === 'saved') ids = library.saved;
    else if (view === 'liked') ids = library.liked;
    else if (view === 'notes') ids = Object.keys(library.notes);

    if (['recent', 'saved', 'liked', 'notes'].includes(view)) {
      [...new Set(ids)].forEach(id => {
        const r = row(id, view === 'notes' ? 'Has a note' : '');
        if (r) root.append(r);
      });

      if (!root.children.length) {
        const empty = document.createElement('p');
        empty.className = 'library-empty';
        empty.textContent = view === 'recent'
          ? 'Your reading history will appear here.'
          : view === 'notes'
            ? 'Your notes will gather here.'
            : 'Nothing here yet — save or like an item to begin.';
        root.append(empty);
      }
    } else {
      const names = Object.keys(library.collections || {});

      names.forEach(name => {
        const group = document.createElement('section');
        group.className = 'library-collection';

        const head = document.createElement('div');
        head.className = 'library-collection-head';

        const h = document.createElement('h3');
        h.textContent = `${name} (${library.collections[name].length})`;

        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'library-delete';
        del.textContent = 'Delete';
        del.addEventListener('click', () => {
          if (confirm(`Delete collection “${name}”? Items are not deleted.`)) {
            delete library.collections[name];
            saveLibrary();
            renderLibrary('collections');
          }
        });

        head.append(h, del);
        group.append(head);

        library.collections[name].forEach(id => {
          const r = row(id);
          if (r) group.append(r);
        });

        if (!group.querySelectorAll('.library-entry').length) {
          const e = document.createElement('p');
          e.className = 'library-empty';
          e.textContent = 'Empty collection.';
          group.append(e);
        }

        root.append(group);
      });

      if (!names.length) {
        const e = document.createElement('p');
        e.className = 'library-empty';
        e.textContent = 'Create collections for moods, authors, or words you want to keep.';
        root.append(e);
      }
    }
  }

  function navigate(id) {
    const el = getById(id);
    closeLibrary();

    if (el) {
      const sec = el.closest('.section-content');
      if (sec?.id) switchSection(sec.id);

      const acc = el.closest('.accordion-item');
      if (acc) setAccordion(acc, true);

      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      openReader(el);
    } else if (library.snapshots[id]) {
      openStoredReader(library.snapshots[id]);
    } else {
      toast('This item is not available in this page.');
    }
  }

  function openStoredReader(d) {
    const text = String(d.text || '');
    const words = Number(d.words) || text.split(/\s+/).filter(Boolean).length;
    const readMins = Number(d.readMins) || Math.max(1, Math.ceil(words / 160));

    state.current = {
      ...d,
      text,
      words,
      readMins,
      kind: d.kind || (PAGE_KIND === 'quote' ? 'Quote' : 'Poem')
    };
    recordRead(d.id);

    if ($('#modal-title')) $('#modal-title').textContent = d.title || 'Untitled';
    if ($('#modal-author')) $('#modal-author').textContent = d.author ? `— ${d.author}` : (d.category || 'Feathoria');
    if ($('#modal-body')) $('#modal-body').textContent = text;
    if ($('#modal-save')) $('#modal-save').textContent = library.saved.includes(d.id) ? '✓ Saved' : '＋ Save';
    if ($('#modal-note-input')) $('#modal-note-input').value = library.notes[d.id] || '';

    $('#modal-prev')?.setAttribute('disabled', '');
    $('#modal-next')?.setAttribute('disabled', '');

    const modal = $('#reading-modal');
    modal?.classList.add('open');
    modal?.setAttribute('aria-hidden', 'false');
    syncBodyScroll();

    applyTypography();
    $('#modal-close')?.focus();
  }

  function exportBackup() {
    const data = {
      app: 'Feathoria',
      version: 2,
      exportedAt: new Date().toISOString(),
      library,
      preferences: loadPrefs(),
      theme: document.documentElement.dataset.theme || 'dark'
    };

    download(
      new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
      `feathoria-backup-${new Date().toISOString().slice(0, 10)}.json`
    );

    toast('Backup downloaded.');
  }

  function importBackup(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const r = new FileReader();
    r.onload = () => {
      try {
        const parsed = JSON.parse(r.result);
        const incoming = parsed?.library || parsed;

        if (!incoming ||
            !Array.isArray(incoming.saved) ||
            !Array.isArray(incoming.liked) ||
            !incoming.notes ||
            typeof incoming.notes !== 'object') {
          throw new Error('Invalid backup');
        }

        if (!confirm('Restore this backup? Your current library will be replaced.')) {
          return;
        }

        library = {
          ...freshLibrary(),
          ...incoming,
          saved: [...new Set(incoming.saved.filter(Boolean))],
          liked: [...new Set(incoming.liked.filter(Boolean))],
          notes: { ...incoming.notes },
          collections: incoming.collections && typeof incoming.collections === 'object' ? { ...incoming.collections } : {},
          snapshots: incoming.snapshots && typeof incoming.snapshots === 'object' ? { ...incoming.snapshots } : {},
          history: Array.isArray(incoming.history) ? incoming.history.slice(0, 50) : [],
          stats: incoming.stats && typeof incoming.stats === 'object'
            ? {
                opened: Number(incoming.stats.opened) || 0,
                days: Array.isArray(incoming.stats.days) ? incoming.stats.days : []
              }
            : { opened: 0, days: [] }
        };

        saveLibrary();
        if (parsed.preferences && typeof parsed.preferences === 'object') savePrefs(parsed.preferences);
        if (parsed.theme) applyTheme(parsed.theme);

        syncAll();
        renderLibrary(state.libraryView || 'recent');
        toast('Backup restored.');
      } catch {
        toast('That file is not a valid Feathoria backup.');
      }
    };

    r.readAsText(file);
  }

  /* ---------- Search, tabs, accordions, filters ---------- */

  function visibleItems() {
    return $$('[data-item-id]').filter(el =>
      !el.classList.contains('item-hidden') &&
      el.closest('.section-content')?.classList.contains('active') !== false &&
      el.closest('.accordion-item')?.style.display !== 'none'
    );
  }

  function setAccordion(acc, open) {
    if (!acc) return;
    acc.classList.toggle('open', open);
    $('.accordion-trigger', acc)?.setAttribute('aria-expanded', String(open));
  }

  function refreshAccordionCounts(isFiltered = false) {
    $$('.accordion-item').forEach(acc => {
      const trigger = $('.accordion-trigger', acc);
      if (!trigger) return;

      const allInAcc = $$('[data-item-id]', acc).length
        ? $$('[data-item-id]', acc)
        : $$(ITEM_SELECTOR, acc);
      const visibleInAcc = allInAcc.filter(el => !el.classList.contains('item-hidden'));

      const hasQuotes = allInAcc.some(el => el.classList.contains('quote-card'));
      const showCount = SHOW_SECTION_COUNTS && (hasQuotes ? SHOW_NUMBERS_FOR_QUOTES : SHOW_NUMBERS_FOR_POEMS);

      let badge = $('.accordion-count', trigger);

      if (!showCount || !allInAcc.length) {
        badge?.remove();
        return;
      }

      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'accordion-count';
        trigger.append(badge);
      }

      badge.textContent = isFiltered && visibleInAcc.length !== allInAcc.length
        ? `${visibleInAcc.length} / ${allInAcc.length}`
        : String(allInAcc.length);
    });
  }

  function upgradeAccordions() {
    $$('.accordion-item').forEach(acc => {
      const h = acc.querySelector(':scope > h3');

      if (h && !h.querySelector('.accordion-trigger')) {
        const open = acc.classList.contains('open');

        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'accordion-trigger';
        b.setAttribute('aria-expanded', String(open));

        const span = document.createElement('span');
        span.textContent = h.textContent.trim();
        b.append(span);

        h.replaceChildren(b);
        b.addEventListener('click', () =>
          setAccordion(acc, !acc.classList.contains('open'))
        );
      }

      const content = acc.querySelector(':scope > .accordion-content');
      if (content && !content.parentElement?.classList.contains('accordion-inner')) {
        const collapse = document.createElement('div');
        collapse.className = 'accordion-collapse';

        const inner = document.createElement('div');
        inner.className = 'accordion-inner';

        content.replaceWith(collapse);
        inner.append(content);
        collapse.append(inner);
      }
    });

    refreshAccordionCounts(false);
  }

  function syncClear() {
    const clear = $('#search-clear');
    if (clear) clear.hidden = !$('#search-input')?.value.trim();
  }

  function filters({ expand = true } = {}) {
    const q = ($('#search-input')?.value || '').trim().toLowerCase();
    const isFiltered = Boolean(q || state.savedOnly);
    const section = $('.section-content.active');
    let count = 0;

    $$('.section-content').forEach(sec => {
      const current = sec === section;

      sec.querySelectorAll('.accordion-item').forEach(acc => {
        let matched = false;

        $$('[data-item-id]', acc).forEach(el => {
          const d = recordOf(el);
          const note = library.notes[el.dataset.itemId] || '';
          const hay = `${d.title} ${d.author} ${d.text} ${d.category} ${note}`.toLowerCase();

          const show = current &&
            (!q || hay.includes(q)) &&
            (!state.savedOnly || library.saved.includes(el.dataset.itemId));

          el.classList.toggle('item-hidden', !show);

          if (show) {
            matched = true;
            count++;
          }
        });

        const head = $('.accordion-trigger span:first-child', acc)?.textContent.toLowerCase() || '';
        acc.style.display = current && (matched || (!state.savedOnly && q && head.includes(q))) ? '' : 'none';

        if (expand && q && matched && current) setAccordion(acc, true);
      });
    });

    refreshAccordionCounts(isFiltered);

    const empty = $('#empty-state');
    if (empty) empty.hidden = count > 0;

    const info = $('#active-filter-info');
    if (info) {
      info.hidden = !isFiltered;
      const text = info.querySelector('span');
      if (text) {
        text.textContent = state.savedOnly
          ? `Showing saved items (${count})`
          : `${count} results for “${q}”`;
      }
    }

    syncClear();
    return count;
  }

  function showSaved() {
    state.savedOnly = true;
    $('#saved-view-label')?.removeAttribute('hidden');
    $('#show-saved')?.classList.add('is-active');
    $('#show-all')?.classList.remove('is-active');
    filters();
    toast(`Saved ${PAGE_KIND}s: ${library.saved.length}`);
  }

  function showAll() {
    state.savedOnly = false;
    $('#saved-view-label')?.setAttribute('hidden', '');
    $('#show-saved')?.classList.remove('is-active');
    $('#show-all')?.classList.add('is-active');
    filters({ expand: false });
  }

  function switchSection(id) {
    $$('.tab-btn').forEach(b => {
      const on = b.dataset.section === id;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });

    $$('.section-content').forEach(s => s.classList.toggle('active', s.id === id));
    filters({ expand: false });
  }

  function focusMode(on) {
    state.focus = Boolean(on);
    document.body.classList.toggle('focus-mode', state.focus);
    $('#focus-toggle')?.classList.toggle('is-active', state.focus);
    $('#focus-toggle')?.setAttribute('aria-pressed', String(state.focus));
    toast(state.focus ? 'Focus mode on.' : 'Focus mode off.');
  }

  function syncAll() {
    $$('[data-item-id]').forEach(el => syncItem(el.dataset.itemId));
    refreshAccordionCounts(Boolean(($('#search-input')?.value || '').trim() || state.savedOnly));
    updateSavedCount();
  }

  /* ---------- Exports, cards, sharing ---------- */

  function formatText(d) {
    return `${d.title}\n${d.author ? `${d.author}\n` : ''}\n${d.text}${library.notes[d.id] ? `\n\nMy note: ${library.notes[d.id]}` : ''}\n\n— Feathoria`;
  }

  async function copy(d) {
    try {
      await navigator.clipboard.writeText(formatText(d));
      toast('Copied.');
    } catch {
      const t = document.createElement('textarea');
      t.value = formatText(d);
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.append(t);
      t.select();

      try {
        document.execCommand('copy');
        toast('Copied.');
      } catch {
        toast('Copy failed.');
      }

      t.remove();
    }
  }

  function download(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  }

  function txtExport(d) {
    download(
      new Blob([formatText(d)], { type: 'text/plain;charset=utf-8' }),
      `${slug(d.title)}.txt`
    );
    toast('Text downloaded.');
  }

  function anthology() {
    if (!library.saved.length) {
      toast('Save some items first.');
      return;
    }

    const entries = library.saved.map(id =>
      getById(id)
        ? formatText(recordOf(getById(id)))
        : library.snapshots[id]
          ? formatText(library.snapshots[id])
          : null
    ).filter(Boolean);

    if (!entries.length) {
      toast('No saved items available to export.');
      return;
    }

    download(
      new Blob([
        `FEATHORIA ANTHOLOGY\n${new Date().toLocaleDateString()}\n\n${entries.join('\n\n' + '—'.repeat(28) + '\n\n')}`
      ], { type: 'text/plain;charset=utf-8' }),
      `feathoria-${PAGE_KIND}s-anthology.txt`
    );

    toast('Anthology exported.');
  }

  function wrap(ctx, text, max) {
    const lines = [];

    String(text || '').split(/\n+/).forEach(p => {
      const words = p.trim().split(/\s+/).filter(Boolean);

      if (!words.length) {
        lines.push('');
        return;
      }

      let line = '';
      words.forEach(w => {
        const test = line ? `${line} ${w}` : w;
        if (ctx.measureText(test).width > max && line) {
          lines.push(line);
          line = w;
        } else {
          line = test;
        }
      });

      if (line) lines.push(line);
    });

    return lines;
  }

  function keepsake(d, theme = 'midnight', ratio = 'auto') {
    const palettes = {
      midnight: ['#161028', '#2e2046', '#f6effc', '#ede5f6', '#eccb8d', '#c6b3db'],
      parchment: ['#f7eee0', '#e9d8bc', '#2c221a', '#382d24', '#8b5b33', '#6e5d4f'],
      botanical: ['#12231d', '#203930', '#eff7f2', '#dbeae2', '#d6b676', '#9cb8a9'],
      ivory: ['#ffffff', '#f3eef9', '#241b33', '#382e48', '#7343a8', '#7c718b']
    };

    const p = palettes[theme] || palettes.midnight;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      toast('Image export unavailable.');
      return;
    }

    const w = 1200;
    const pad = 96;
    const max = w - pad * 2;

    ctx.font = 'bold 48px Georgia, serif';
    const tl = wrap(ctx, d.title, max);

    ctx.font = '32px Georgia, serif';
    const bl = wrap(ctx, d.text, max);

    let h = pad * 2 + tl.length * 62 + bl.length * 50 + (d.author ? 75 : 45) + 120;
    if (ratio === 'square') h = Math.max(1200, h);
    if (ratio === 'story') h = Math.max(2133, h);
    h = Math.min(4096, h);

    canvas.width = w;
    canvas.height = h;

    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, p[0]);
    g.addColorStop(1, p[1]);

    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = `${p[4]}88`;
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, w - 72, h - 72);

    ctx.fillStyle = p[4];
    ctx.font = 'bold 21px "DM Sans", Arial, sans-serif';
    ctx.fillText(`FEATHORIA / ${String(d.kind || PAGE_KIND).toUpperCase()}`, pad, pad);

    let y = pad + 92;

    ctx.fillStyle = p[2];
    ctx.font = 'bold 48px Georgia, serif';
    tl.forEach(line => {
      ctx.fillText(line, pad, y);
      y += 62;
    });

    if (d.author) {
      y += 14;
      ctx.fillStyle = p[4];
      ctx.font = 'italic 25px Georgia, serif';
      ctx.fillText(`— ${d.author}`, pad, y);
      y += 58;
    } else {
      y += 45;
    }

    ctx.fillStyle = p[3];
    ctx.font = '32px Georgia, serif';
    const maxBodyY = h - pad - 44;
    for (const line of bl) {
      if (y > maxBodyY) {
        ctx.fillText('…', pad, maxBodyY);
        break;
      }
      if (line) ctx.fillText(line, pad, y);
      y += 50;
    }

    ctx.fillStyle = p[5];
    ctx.font = '20px "DM Sans", Arial, sans-serif';
    ctx.fillText('feathoria · a quiet corner of the internet', pad, h - pad / 2);

    canvas.toBlob(b => {
      if (b) download(b, `${slug(d.title)}-${theme}.png`);
      else toast('PNG export failed.');
    });
  }

  /* ---------- Setup, events, accessibility ---------- */

  function initToolbar() {
    const toolbar = $('.feature-toolbar');
    if (!toolbar || $('#ambient-select')) return;

    const sound = document.createElement('div');
    sound.className = 'sound-controls';
    sound.innerHTML = `
      <span aria-hidden="true">🎧</span>
      <select id="ambient-select" aria-label="Ambient sound">
        <option value="off">Ambient: Off</option>
        <option value="rain">Soft Rain</option>
        <option value="fire">Fireplace</option>
        <option value="brown">Deep Calm</option>
      </select>
    `;

    const lib = document.createElement('button');
    lib.className = 'tool-btn';
    lib.type = 'button';
    lib.textContent = '▤ Personal Library';
    lib.addEventListener('click', () => openLibrary());

    const backup = document.createElement('button');
    backup.className = 'tool-btn';
    backup.type = 'button';
    backup.textContent = '⇧ Backup';
    backup.addEventListener('click', exportBackup);

    const exp = document.createElement('button');
    exp.className = 'tool-btn';
    exp.type = 'button';
    exp.textContent = '⇩ Export Saved';
    exp.addEventListener('click', anthology);

    toolbar.append(sound, lib, backup, exp);

    $('#ambient-select')?.addEventListener('change', e => Ambient.start(e.target.value));
  }

  function trapTab(event, root) {
    if (!root) return;
    const f = $$(
      'button:not([disabled]), select:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      root
    ).filter(x => x.offsetParent !== null);

    if (!f.length) return;

    const first = f[0];
    const last = f[f.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function init() {
    let savedTheme = 'dark';
    try {
      savedTheme = localStorage.getItem(STORAGE.theme) || 'dark';
    } catch {}
    applyTheme(savedTheme);

    const prefs = loadPrefs();
    state.fontSize = clampFontSize(prefs.fontSize);
    state.lineHeight = clampLineHeight(prefs.lineHeight);
    state.fontIndex = FONTS[prefs.fontIndex] ? Number(prefs.fontIndex) : 0;

    const bar = document.createElement('div');
    bar.id = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.prepend(bar);

    const exit = document.createElement('button');
    exit.id = 'exit-focus-fab';
    exit.type = 'button';
    exit.textContent = '✕ Exit Focus';
    exit.addEventListener('click', () => focusMode(false));
    document.body.append(exit);

    const searchWrap = $('.search-wrap');
    const search = $('#search-input');

    if (searchWrap && search && !$('#search-clear')) {
      const clear = document.createElement('button');
      clear.id = 'search-clear';
      clear.className = 'search-clear';
      clear.type = 'button';
      clear.textContent = '×';
      clear.title = 'Clear search';
      clear.setAttribute('aria-label', 'Clear search');
      clear.hidden = true;

      clear.addEventListener('click', () => {
        search.value = '';
        filters({ expand: false });
        search.focus();
      });

      searchWrap.append(clear);
    }

    initToolbar();
    upgradeAccordions();
    decorateAll();
    buildModalControls();

    $('#theme-toggle')?.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme || 'dark';
      applyTheme(THEMES[(THEMES.indexOf(current) + 1) % THEMES.length]);
      toast(`Theme: ${document.documentElement.dataset.theme}`);
    });

    $$('.tab-btn').forEach(b =>
      b.addEventListener('click', () => switchSection(b.dataset.section))
    );

    $('#show-saved')?.addEventListener('click', showSaved);
    $('#show-all')?.addEventListener('click', showAll);
    $('#show-all-inline')?.addEventListener('click', showAll);
    $('#focus-toggle')?.addEventListener('click', () => focusMode(!state.focus));

    search?.addEventListener('input', () => {
      clearTimeout(state.searchTimer);
      state.searchTimer = setTimeout(() => filters(), 100);
    });

    $('#random-item')?.addEventListener('click', () => {
      const list = visibleItems();
      if (!list.length) {
        toast('No items match.');
        return;
      }

      const el = list[Math.floor(Math.random() * list.length)];
      setAccordion(el.closest('.accordion-item'), true);
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      openReader(el);
    });

    document.addEventListener('click', e => {
      const b = e.target.closest('[data-action]');
      const el = b?.closest('[data-item-id]');
      if (!b || !el) return;

      const d = recordOf(el);
      const id = el.dataset.itemId;

      switch (b.dataset.action) {
        case 'open':
          openReader(el);
          break;
        case 'like':
          toggleList('liked', id);
          break;
        case 'save':
          toggleList('saved', id);
          break;
        case 'copy':
          copy(d);
          break;
        case 'card':
          openReader(el);
          keepsake(
            d,
            $('#card-style-select')?.value || 'midnight',
            $('#card-ratio-select')?.value || 'auto'
          );
          break;
      }
    });

    $('#modal-close')?.addEventListener('click', closeReader);

    $('#reading-modal')?.addEventListener('click', e => {
      if (e.target.id === 'reading-modal') closeReader();
    });

    $('#modal-copy')?.addEventListener('click', () => state.current && copy(state.current));
    $('#modal-save')?.addEventListener('click', () => state.current && toggleList('saved', state.current.id));
    $('#modal-download')?.addEventListener('click', () =>
      state.current && keepsake(
        state.current,
        $('#card-style-select')?.value || 'midnight',
        $('#card-ratio-select')?.value || 'auto'
      )
    );
    $('#modal-text')?.addEventListener('click', () => state.current && txtExport(state.current));

    $('#modal-share')?.addEventListener('click', async () => {
      if (!state.current) return;

      try {
        if (navigator.share) {
          await navigator.share({
            title: state.current.title,
            text: formatText(state.current),
            url: `${location.href.split('#')[0]}#${encodeURIComponent(state.current.id)}`
          });
        } else {
          await copy(state.current);
        }
      } catch {}
    });

    document.addEventListener('keydown', e => {
      const reader = $('#reading-modal')?.classList.contains('open');
      const libraryOpen = $('#feathoria-library-panel')?.classList.contains('open');
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName) ||
        document.activeElement?.isContentEditable;

      if (e.key === 'Escape' && reader) {
        closeReader();
        return;
      }

      if (e.key === 'Escape' && libraryOpen) {
        closeLibrary();
        return;
      }

      if (e.key === 'Tab' && reader) {
        trapTab(e, $('.modal-panel'));
        return;
      }

      if (e.key === 'Tab' && libraryOpen) {
        trapTab(e, $('.feathoria-library'));
        return;
      }

      if (reader && !typing && e.key === 'ArrowLeft') {
        e.preventDefault();
        stepReader(-1);
      } else if (reader && !typing && e.key === 'ArrowRight') {
        e.preventDefault();
        stepReader(1);
      } else if (!reader && !libraryOpen && !typing && e.key === '/') {
        e.preventDefault();
        search?.focus();
      }
    });

    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const el = getById(id);

      if (el) {
        const sec = el.closest('.section-content');
        if (sec?.id) switchSection(sec.id);

        setTimeout(() => {
          setAccordion(el.closest('.accordion-item'), true);
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          openReader(el);
        }, 150);
      }
    }

    if ($('#year')) $('#year').textContent = String(new Date().getFullYear());

    const top = $('#scroll-top');

    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const pct = max > 0 ? (scrollY / max) * 100 : 0;

      bar.style.width = `${pct}%`;
      top?.classList.toggle('visible', scrollY > 500);

      const panel = $('.modal-panel');
      const prog = $('.modal-progress', panel || document);
      if (panel && prog) {
        const m = panel.scrollHeight - panel.clientHeight;
        prog.style.width = m > 0 ? `${(panel.scrollTop / m) * 100}%` : '0%';
      }
    }, { passive: true });

    top?.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

    if (!$('.section-content.active')) {
      switchSection($('.section-content')?.id || 'topic');
    } else {
      filters({ expand: false });
    }
  }

  function applyTheme(name) {
    const t = THEMES.includes(name) ? name : 'dark';
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem(STORAGE.theme, t);
    } catch {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
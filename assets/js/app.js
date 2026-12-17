/* Nourhan Matwally | Digital Solutions — Phase 1
   All copy comes from content/site.json. This file only renders it and
   handles language, the mobile menu, portfolio filters and the request dialog. */
(function () {
  'use strict';

  var STORE_KEY = 'nds-lang';
  var DATA = null;
  var lang = 'ar';
  var activeFilter = 'all';
  var selectedService = 0;
  var lastFocus = null;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- helpers ---------- */
  function pick(node, l) {
    if (node === null || node === undefined) return '';
    if (typeof node === 'string') return node;
    if (Array.isArray(node)) return node;
    return node[l] !== undefined ? node[l] : (node.ar || node.en || '');
  }
  function get(path) {
    return path.split('.').reduce(function (acc, k) {
      return (acc && acc[k] !== undefined) ? acc[k] : null;
    }, DATA);
  }
  function t(path) { return pick(get(path), lang); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  /* ---------- static text ---------- */
  function applyStatic() {
    $$('[data-i18n]').forEach(function (node) {
      var v = t(node.getAttribute('data-i18n'));
      if (typeof v === 'string') node.textContent = v;
    });
    $$('[data-i18n-aria]').forEach(function (node) {
      var v = t(node.getAttribute('data-i18n-aria'));
      if (typeof v === 'string') node.setAttribute('aria-label', v);
    });
    $$('[data-i18n-placeholder]').forEach(function (node) {
      var v = t(node.getAttribute('data-i18n-placeholder'));
      if (typeof v === 'string') node.setAttribute('placeholder', v);
    });
    document.title = t('meta.title');
    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));
    var og = $('meta[property="og:title"]');
    if (og) og.setAttribute('content', 'Nourhan Matwally | Digital Solutions — ' + t('brand.tagline'));
  }

  /* ---------- hero chips ---------- */
  function buildHero() {
    var list = $('#heroChips');
    if (!list) return;
    list.innerHTML = '';
    (get('hero.panelItems') || []).forEach(function (item) {
      list.appendChild(el('li', null, pick(item, lang)));
    });
  }

  /* ---------- services ---------- */
  function buildServices() {
    var grid = $('#servicesGrid');
    if (!grid) return;
    grid.innerHTML = '';
    (get('services.items') || []).forEach(function (item, i) {
      var card = el('article', 'service' + (item.featured ? ' service--featured' : '') + (i === 3 ? ' service--wide' : ''));
      card.setAttribute('data-service', String(i));

      if (item.featured) {
        var wm = el('span', 'service__wm');
        wm.setAttribute('aria-hidden', 'true');
        wm.innerHTML = '<svg viewBox="0 0 116 96"><g fill="currentColor"><rect x="8" y="16" width="16" height="64"/><rect x="50" y="16" width="16" height="64"/><rect x="92" y="16" width="16" height="64"/><polygon points="8,16 26,16 66,80 50,80"/><polygon points="50,16 66,16 87,80 71,80"/><polygon points="71,80 87,80 108,16 92,16"/></g></svg>';
        card.appendChild(wm);
      }

      var top = el('div', 'service__top');
      top.appendChild(el('span', 'service__no', '0' + (i + 1)));
      top.appendChild(el('span', 'service__tag', item.featured ? t('services.coreTag') : t('services.supportTag')));
      card.appendChild(top);

      var body = el('div', 'service__body');
      body.appendChild(el('h3', 'service__title', pick(item.title, lang)));
      body.appendChild(el('p', 'service__scope', pick(item.scope, lang)));
      body.appendChild(el('p', 'service__desc', pick(item.desc, lang)));
      card.appendChild(body);

      var action = el('button', 'service__action', t('services.cardAction'));
      action.type = 'button';
      action.setAttribute('data-service', String(i));
      card.appendChild(action);

      card.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        openModal(i);
      });
      grid.appendChild(card);
    });
  }

  /* ---------- portfolio ---------- */
  function buildFilters() {
    var box = $('#filters');
    if (!box) return;
    box.innerHTML = '';
    (get('portfolio.filters') || []).forEach(function (f) {
      var b = el('button', 'filter', pick(f.label, lang));
      b.type = 'button';
      b.setAttribute('data-filter', f.id);
      b.setAttribute('aria-pressed', f.id === activeFilter ? 'true' : 'false');
      b.addEventListener('click', function () { setFilter(f.id); });
      box.appendChild(b);
    });
  }

  function buildGallery() {
    var box = $('#gallery');
    if (!box) return;
    box.innerHTML = '';
    (get('portfolio.items') || []).forEach(function (item) {
      var card = el('article', 'gcard');
      card.setAttribute('data-cat', item.cat);

      var media = el('div', 'gcard__media');
      var img = document.createElement('img');
      img.src = item.cover;
      img.alt = '';
      img.loading = 'lazy';
      img.width = 800;
      img.height = 600;
      media.appendChild(img);
      media.appendChild(el('span', 'gcard__badge', t('portfolio.badge')));
      card.appendChild(media);

      var body = el('div', 'gcard__body');
      body.appendChild(el('h3', 'gcard__title', pick(item.title, lang)));
      body.appendChild(el('p', 'gcard__meta', pick(item.meta, lang)));
      card.appendChild(body);

      card.classList.toggle('is-hidden', activeFilter !== 'all' && item.cat !== activeFilter);
      box.appendChild(card);
    });
  }

  function setFilter(id) {
    activeFilter = id;
    $$('.filter').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-filter') === id ? 'true' : 'false');
    });
    $$('.gcard').forEach(function (card) {
      var show = id === 'all' || card.getAttribute('data-cat') === id;
      card.classList.toggle('is-hidden', !show);
      card.classList.remove('is-in');
      if (show) { void card.offsetWidth; card.classList.add('is-in'); }
    });
  }

  /* ---------- about facts / tools / why ---------- */
  function buildAbout() {
    var dl = $('#aboutFacts');
    if (!dl) return;
    dl.innerHTML = '';
    (get('about.facts') || []).forEach(function (f) {
      var wrap = el('div');
      wrap.appendChild(el('dt', null, pick(f.k, lang)));
      wrap.appendChild(el('dd', null, pick(f.v, lang)));
      dl.appendChild(wrap);
    });
  }
  function buildTools() {
    var ul = $('#toolsList');
    if (!ul) return;
    ul.innerHTML = '';
    (get('skills.items') || []).forEach(function (name) {
      ul.appendChild(el('li', 'chip', name));
    });
  }
  function buildWhy() {
    var ol = $('#whyList');
    if (!ol) return;
    ol.innerHTML = '';
    (get('why.items') || []).forEach(function (item, i) {
      var li = el('li');
      li.appendChild(el('span', 'why__no', '0' + (i + 1)));
      var wrap = el('div');
      wrap.appendChild(el('h3', 'why__title', pick(item.title, lang)));
      wrap.appendChild(el('p', 'why__desc', pick(item.desc, lang)));
      li.appendChild(wrap);
      ol.appendChild(li);
    });
  }

  /* ---------- request dialog ---------- */
  function buildModalServices() {
    var box = $('#modalServices');
    if (!box) return;
    box.innerHTML = '';
    (get('services.items') || []).forEach(function (item, i) {
      var b = el('button', 'modal__service', pick(item.title, lang));
      b.type = 'button';
      b.setAttribute('data-index', String(i));
      b.setAttribute('aria-pressed', i === selectedService ? 'true' : 'false');
      b.addEventListener('click', function () {
        selectedService = i;
        $$('.modal__service').forEach(function (x) {
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
        updateMailto();
      });
      box.appendChild(b);
    });
  }

  function updateMailto() {
    var link = $('#modalSend');
    if (!link) return;
    var items = get('services.items') || [];
    var service = items[selectedService] ? pick(items[selectedService].title, lang) : '';
    var note = ($('#modalNote') && $('#modalNote').value || '').trim();
    var subject, body;
    if (lang === 'ar') {
      subject = 'طلب خدمة — ' + service;
      body = 'الخدمة المطلوبة: ' + service + '\n\n' +
             (note ? 'عن احتياجي:\n' + note + '\n\n' : '') +
             'الاسم:\nمتى تفضلين التواصل:\n';
    } else {
      subject = 'Service request — ' + service;
      body = 'Service: ' + service + '\n\n' +
             (note ? 'What I need:\n' + note + '\n\n' : '') +
             'Name:\nBest time to reach me:\n';
    }
    link.href = 'mailto:nourhanmatwally09@gmail.com?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function openModal(index) {
    var modal = $('#modal');
    if (!modal) return;
    lastFocus = document.activeElement;
    if (typeof index === 'number') selectedService = index;
    $$('.modal__service').forEach(function (x) {
      x.setAttribute('aria-pressed', x.getAttribute('data-index') === String(selectedService) ? 'true' : 'false');
    });
    updateMailto();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var panel = $('.modal__panel');
    if (panel) panel.focus();
  }

  function closeModal() {
    var modal = $('#modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function trapFocus(e) {
    var modal = $('#modal');
    if (!modal || modal.hidden || e.key !== 'Tab') return;
    var f = $$('a[href],button:not([disabled]),textarea,input,select,[tabindex]:not([tabindex="-1"])', modal)
      .filter(function (n) { return n.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- mobile menu ---------- */
  function setMenu(open) {
    var menu = $('#mobileMenu');
    var burger = $('#burger');
    if (!menu || !burger) return;
    menu.hidden = !open;
    menu.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      var first = $('a', menu);
      if (first) first.focus();
    } else {
      burger.focus();
    }
  }

  /* ---------- language ---------- */
  function applyLang(next, remember) {
    lang = (next === 'en') ? 'en' : 'ar';
    var html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    if (remember !== false) {
      try { localStorage.setItem(STORE_KEY, lang); } catch (err) {}
    }
    $$('.lang__btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStatic();
    buildHero();
    buildServices();
    buildFilters();
    buildGallery();
    buildAbout();
    buildTools();
    buildWhy();
    buildModalServices();
    updateMailto();
  }

  /* ---------- motion ---------- */
  function observeReveals() {
    var targets = $$('.section__head, .service, .gcard, .about__media, .about__copy, .tools__head, .chips, .why li, .contact__copy, .contact__aside, .hero__visual');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (n) {
      n.classList.add('reveal');
      if (n.getBoundingClientRect().top < window.innerHeight * 0.92) n.classList.add('is-in');
      else io.observe(n);
    });
  }

  /* ---------- boot ---------- */
  function wire() {
    $$('.lang__btn').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });

    var burger = $('#burger');
    if (burger) burger.addEventListener('click', function () { setMenu(true); });
    var close = $('#menuClose');
    if (close) close.addEventListener('click', function () { setMenu(false); });
    $$('#mobileNav a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });

    var req = $('#requestBtn');
    if (req) req.addEventListener('click', function () { openModal(0); });

    $$('[data-close]').forEach(function (n) {
      n.addEventListener('click', closeModal);
    });
    var note = $('#modalNote');
    if (note) note.addEventListener('input', updateMailto);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!$('#modal').hidden) closeModal();
        else if (!$('#mobileMenu').hidden) setMenu(false);
      }
      trapFocus(e);
    });

    var header = $('.header');
    var onScroll = function () {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function start() {
    fetch('content/site.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('content'); return r.json(); })
      .then(function (json) {
        DATA = json;
        var fromUrl = new URLSearchParams(location.search).get('lang');
        var stored = null;
        try { stored = localStorage.getItem(STORE_KEY); } catch (err) {}
        applyLang(fromUrl || stored || 'ar', Boolean(fromUrl || stored));
        wire();
        observeReveals();
      })
      .catch(function () {
        document.documentElement.setAttribute('lang', 'ar');
        document.documentElement.setAttribute('dir', 'rtl');
      });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

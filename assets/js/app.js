/* Nourhan Matwally | Digital Solutions
   All copy comes from content/site.json. This file renders it, handles the
   language switch, the mobile menu, filters, and the request form. */
(function () {
  'use strict';

  var BASE = window.NDS_BASE || '';
  var STORE_KEY = 'nds-lang';
  var DATA = null;
  var lang = 'ar';
  var activeFilter = 'all';
  var lastFocus = null;
  var page = 'home';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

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
  function asset(p) { return /^https?:/.test(p) ? p : BASE + p; }
  function isFilled(v) { return typeof v === 'string' && v.trim().length > 0; }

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
    var meta = get('meta.pages.' + page);
    if (meta) {
      document.title = pick(meta.title, lang) || t('meta.title');
      var desc = $('meta[name="description"]');
      if (desc) desc.setAttribute('content', pick(meta.description, lang) || t('meta.description'));
    } else {
      document.title = t('meta.title');
    }
  }

  /* ---------- small builders ---------- */
  function sectionHead(eyebrow, title, lead, id) {
    var head = el('header', 'section__head');
    if (eyebrow) head.appendChild(el('p', 'eyebrow eyebrow--ar', eyebrow));
    var h = el('h2', 'section__title', title);
    if (id) h.id = id;
    head.appendChild(h);
    if (lead) head.appendChild(el('p', 'section__lead', lead));
    return head;
  }

  function slotBlock(label) {
    var box = el('div', 'slot');
    box.appendChild(el('span', 'slot__tag', t('ui.slotPending')));
    if (label) box.appendChild(el('p', 'slot__text', label));
    box.appendChild(el('p', 'slot__note', t('ui.slotNote')));
    return box;
  }

  function ctaBand(title, label, href) {
    var band = el('section', 'ctaband');
    var wrap = el('div', 'wrap ctaband__inner');
    wrap.appendChild(el('h2', 'ctaband__title', title));
    var a = el('a', 'btn btn--primary', label);
    a.href = href;
    wrap.appendChild(a);
    band.appendChild(wrap);
    return band;
  }

  /* ---------- home ---------- */
  function buildHero() {
    var list = $('#heroChips');
    if (!list) return;
    list.innerHTML = '';
    (get('hero.panelItems') || []).forEach(function (item) {
      list.appendChild(el('li', null, pick(item, lang)));
    });
  }

  function buildHomeServices() {
    var grid = $('#homeServices');
    if (!grid) return;
    grid.innerHTML = '';
    (get('servicesPage.units') || []).forEach(function (u, i) {
      var card = el('article', 'scard' + (u.core ? ' scard--core' : ''));
      var top = el('div', 'scard__top');
      top.appendChild(el('span', 'scard__no', '0' + (i + 1)));
      top.appendChild(el('span', 'scard__tag', u.core ? t('servicesPage.coreTag') : t('servicesPage.supportTag')));
      card.appendChild(top);
      card.appendChild(el('h3', 'scard__title', pick(u.title, lang)));
      card.appendChild(el('p', 'scard__scope', pick(u.scope, lang)));
      card.appendChild(el('p', 'scard__lead', pick(u.lead, lang)));
      var a = el('a', 'scard__link', t('ui.viewService'));
      a.href = BASE + 'services.html#' + u.id;
      card.appendChild(a);
      grid.appendChild(card);
    });
  }

  function projectCard(p) {
    var card = el('article', 'gcard');
    card.setAttribute('data-cat', p.cat);
    var media = el('div', 'gcard__media');
    var img = document.createElement('img');
    img.src = asset(p.cover);
    img.alt = '';
    img.loading = 'lazy';
    media.appendChild(img);
    if (p.status === 'sample') media.appendChild(el('span', 'gcard__badge', t('portfolio.badge')));
    card.appendChild(media);
    var body = el('div', 'gcard__body');
    var h = el('h3', 'gcard__title', pick(p.title, lang));
    body.appendChild(h);
    body.appendChild(el('p', 'gcard__meta', pick(p.summary, lang)));
    if (p.status !== 'sample') {
      var a = el('a', 'gcard__link', t('ui.viewCase'));
      a.href = BASE + 'work/' + p.slug + '.html';
      body.appendChild(a);
    }
    card.appendChild(body);
    return card;
  }

  function buildHomeWork() {
    var box = $('#homeWork');
    if (!box) return;
    box.innerHTML = '';
    (get('projects') || []).filter(function (p) { return p.status !== 'sample'; }).forEach(function (p) {
      box.appendChild(projectCard(p));
    });
  }

  function buildProcess(target) {
    var box = target ? $(target) : $('#homeProcess');
    if (!box) return;
    box.innerHTML = '';
    var steps = get('servicesPage.process') || [];
    box.appendChild(sectionHead(null, t('servicesPage.processTitle'), null));
    var ol = el('ol', 'steps');
    steps.forEach(function (s, i) {
      var li = el('li', 'steps__item');
      li.appendChild(el('span', 'steps__no', '0' + (i + 1)));
      li.appendChild(el('h3', 'steps__title', pick(s.t, lang)));
      li.appendChild(el('p', 'steps__desc', pick(s.d, lang)));
      ol.appendChild(li);
    });
    box.appendChild(ol);
  }

  function buildAboutPreview() {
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
    (get('skills.items') || []).forEach(function (name) { ul.appendChild(el('li', 'chip', name)); });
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

  /* ---------- services page ---------- */
  function buildServiceUnits() {
    var box = $('#serviceUnits');
    if (!box) return;
    box.innerHTML = '';
    (get('servicesPage.units') || []).forEach(function (u, i) {
      var sec = el('section', 'unit' + (u.core ? ' unit--core' : ''));
      sec.id = u.id;
      var head = el('div', 'unit__head');
      var kicker = el('p', 'unit__no', '0' + (i + 1));
      head.appendChild(kicker);
      head.appendChild(el('span', 'unit__tag', u.core ? t('servicesPage.coreTag') : t('servicesPage.supportTag')));
      head.appendChild(el('h2', 'unit__title', pick(u.title, lang)));
      head.appendChild(el('p', 'unit__scope', pick(u.scope, lang)));
      sec.appendChild(head);
      sec.appendChild(el('p', 'unit__lead', pick(u.lead, lang)));
      if (isFilled(pick(u.forWho, lang))) {
        var who = el('div', 'unit__who');
        who.appendChild(el('h3', 'unit__h', t('ui.forWho')));
        who.appendChild(el('p', null, pick(u.forWho, lang)));
        sec.appendChild(who);
      }
      var del = el('div', 'unit__deliv');
      del.appendChild(el('h3', 'unit__h', t('ui.deliverables')));
      var ul = el('ul', 'deliv');
      (u.deliverables || []).forEach(function (d) { ul.appendChild(el('li', null, pick(d, lang))); });
      del.appendChild(ul);
      sec.appendChild(del);
      var a = el('a', 'btn btn--primary', t('ui.requestThis'));
      a.href = BASE + 'request.html?service=' + encodeURIComponent(u.id);
      sec.appendChild(a);
      box.appendChild(sec);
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

  function buildWorkGrid() {
    var box = $('#workGrid');
    if (!box) return;
    box.innerHTML = '';
    (get('projects') || []).forEach(function (p) {
      var card = projectCard(p);
      card.classList.toggle('is-hidden', activeFilter !== 'all' && p.cat !== activeFilter);
      box.appendChild(card);
    });
    (get('portfolio.items') || []).forEach(function (item) {
      var card = el('article', 'gcard');
      card.setAttribute('data-cat', item.cat);
      var media = el('div', 'gcard__media');
      var img = document.createElement('img');
      img.src = asset(item.cover); img.alt = ''; img.loading = 'lazy';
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
    $$('#workGrid .gcard').forEach(function (card) {
      var show = id === 'all' || card.getAttribute('data-cat') === id;
      card.classList.toggle('is-hidden', !show);
      card.classList.remove('is-in');
      if (show) { void card.offsetWidth; card.classList.add('is-in'); }
    });
  }

  /* ---------- about page ---------- */
  function listInto(sel, arr, cls) {
    var box = $(sel);
    if (!box) return;
    box.innerHTML = '';
    (arr || []).forEach(function (item) {
      box.appendChild(el('li', cls || null, pick(item, lang)));
    });
  }

  function buildAboutPage() {
    var bio = $('#aboutBio');
    if (bio) {
      bio.innerHTML = '';
      (get('aboutPage.bio') || []).forEach(function (p) { bio.appendChild(el('p', null, pick(p, lang))); });
    }
    listInto('#aboutQuals', get('aboutPage.quals'));
    listInto('#aboutCourses', get('aboutPage.courses'));
    var exp = $('#aboutExp');
    if (exp) {
      exp.innerHTML = '';
      (get('aboutPage.exp') || []).forEach(function (e) {
        var item = el('article', 'exp');
        item.appendChild(el('h3', 'exp__title', pick(e.t, lang)));
        item.appendChild(el('p', 'exp__date', pick(e.d, lang)));
        item.appendChild(el('p', 'exp__text', pick(e.x, lang)));
        exp.appendChild(item);
      });
    }
    var langs = $('#aboutLangs');
    if (langs) {
      langs.innerHTML = '';
      (get('aboutPage.langs') || []).forEach(function (l) {
        var row = el('div', 'langrow');
        row.appendChild(el('span', 'langrow__k', pick(l.k, lang)));
        row.appendChild(el('span', 'langrow__v', pick(l.v, lang)));
        langs.appendChild(row);
      });
    }
    var member = $('#aboutMember');
    if (member) member.textContent = t('aboutPage.member');
    var appr = $('#aboutApproach');
    if (appr) {
      appr.innerHTML = '';
      (get('aboutPage.approach') || []).forEach(function (a, i) {
        var li = el('li', 'steps__item');
        li.appendChild(el('span', 'steps__no', '0' + (i + 1)));
        li.appendChild(el('h3', 'steps__title', pick(a.t, lang)));
        li.appendChild(el('p', 'steps__desc', pick(a.d, lang)));
        appr.appendChild(li);
      });
    }
    document.querySelectorAll('.aboutPortrait').forEach(function (img) {
      img.alt = pick(get('aboutPage.portraitAlt'), lang) || img.alt;
    });
  }

  /* ---------- case study ---------- */
  function caseSection(titleKey, value) {
    var sec = el('section', 'case__section');
    sec.appendChild(el('h2', 'case__h', titleKey));
    if (isFilled(pick(value, lang))) sec.appendChild(el('p', 'case__p', pick(value, lang)));
    else sec.appendChild(slotBlock());
    return sec;
  }

  function buildCase() {
    var root = $('#caseBody');
    if (!root) return;
    var slug = document.body.getAttribute('data-project');
    var project = (get('projects') || []).filter(function (p) { return p.slug === slug; })[0];
    if (!project) return;
    root.innerHTML = '';
    var labels = get('caseLabels') || {};
    var fill = function (sel, val) {
      var n = document.querySelector(sel);
      if (n) n.textContent = val;
    };
    fill('h1[data-project-title="' + slug + '"]', pick(project.title, lang));
    fill('.crumbs [data-project-title="' + slug + '"]', pick(project.title, lang));
    fill('p[data-project-summary="' + slug + '"]', pick(project.summary, lang));
    fill('[data-project-role="' + slug + '"]', pick(project.role, lang));
    fill('[data-project-period="' + slug + '"]', pick(project.period, lang));
    fill('[data-project-meta="' + slug + '"]', pick(project.meta, lang));

    root.appendChild(caseSection(pick(labels.problem, lang), project.detail.problem));
    root.appendChild(caseSection(pick(labels.audience, lang), project.detail.audience));
    root.appendChild(caseSection(pick(labels.approach, lang), project.detail.approach));

    var model = project.detail.model;
    if (model) {
      var mSec = el('section', 'case__section model');
      mSec.appendChild(el('p', 'eyebrow eyebrow--ar', pick(model.eyebrow, lang)));
      mSec.appendChild(el('h2', 'case__h', pick(model.title, lang)));
      mSec.appendChild(el('p', 'case__p', pick(model.lead, lang)));
      var grid = el('div', 'model__grid');
      (model.components || []).forEach(function (c) {
        var card = el('article', 'mcard');
        var top = el('div', 'mcard__top');
        top.appendChild(el('span', 'mcard__k', pick(c.k, lang)));
        top.appendChild(el('span', 'mcard__en', c.en || ''));
        card.appendChild(top);
        card.appendChild(el('h3', 'mcard__title', pick(c.title, lang)));
        card.appendChild(el('p', 'mcard__body', pick(c.body, lang)));
        grid.appendChild(card);
      });
      mSec.appendChild(grid);
      if ((model.acro || []).length) {
        mSec.appendChild(el('h3', 'model__sub', pick(model.acroTitle, lang)));
        var acro = el('div', 'acro');
        (model.acro || []).forEach(function (a) {
          var item = el('div', 'acro__item');
          item.appendChild(el('span', 'acro__letter', a.letter));
          var wrap = el('div', 'acro__body');
          wrap.appendChild(el('span', 'acro__name', a.name));
          wrap.appendChild(el('p', 'acro__text', pick(a.body, lang)));
          item.appendChild(wrap);
          acro.appendChild(item);
        });
        mSec.appendChild(acro);
      }
      var th = el('div', 'model__note');
      th.appendChild(el('h3', 'model__sub', pick(model.theoryTitle, lang)));
      th.appendChild(el('p', null, pick(model.theory, lang)));
      th.appendChild(el('h3', 'model__sub', pick(model.summaryTitle, lang)));
      th.appendChild(el('p', 'model__summary', pick(model.summary, lang)));
      mSec.appendChild(th);
      mSec.appendChild(el('p', 'model__credit', pick(model.credit, lang)));
      root.appendChild(mSec);
    }

    var mods = project.detail.modules || [];
    var modSec = el('section', 'case__section');
    modSec.appendChild(el('h2', 'case__h', pick(labels.modules, lang)));
    if (mods.length) {
      var ol = el('ol', 'modules');
      mods.forEach(function (m, i) {
        var li = el('li', 'modules__item');
        li.appendChild(el('span', 'modules__no', '0' + (i + 1)));
        var wrap = el('div');
        wrap.appendChild(el('h3', 'modules__title', pick(m.title, lang)));
        wrap.appendChild(el('p', 'modules__desc', pick(m.desc, lang)));
        if (m.parts && m.parts.length) {
          var ul = el('ul', 'modules__parts');
          m.parts.forEach(function (p) { ul.appendChild(el('li', null, pick(p, lang))); });
          wrap.appendChild(ul);
        }
        li.appendChild(wrap);
        ol.appendChild(li);
      });
      modSec.appendChild(ol);
    } else {
      modSec.appendChild(slotBlock());
    }
    root.appendChild(modSec);

    var tools = project.detail.tools || [];
    var toolSec = el('section', 'case__section');
    toolSec.appendChild(el('h2', 'case__h', pick(labels.tools, lang)));
    if (tools.length) {
      var ul = el('ul', 'chips');
      tools.forEach(function (x) { ul.appendChild(el('li', 'chip', pick(x, lang))); });
      toolSec.appendChild(ul);
    } else {
      toolSec.appendChild(slotBlock());
    }
    root.appendChild(toolSec);

    var figs = project.detail.figures || [];
    if (figs.length) {
      var figSec = el('section', 'case__section');
      figSec.appendChild(el('h2', 'case__h', pick(labels.evidence, lang)));
      figs.forEach(function (f) {
        var fig = el('figure', 'figure');
        var img = document.createElement('img');
        img.src = asset(f.src);
        img.alt = pick(f.alt, lang);
        img.loading = 'lazy';
        if (f.width) { img.width = f.width; }
        fig.appendChild(img);
        var cap = el('figcaption', 'figure__cap', pick(f.caption, lang));
        fig.appendChild(cap);
        figSec.appendChild(fig);
      });
      root.appendChild(figSec);
    }

    root.appendChild(caseSection(pick(labels.results, lang), project.detail.results));
  }

  /* ---------- request form ---------- */
  function buildForm() {
    var form = $('#reqForm');
    if (!form) return;
    var sel = $('#reqService');
    if (sel) {
      sel.innerHTML = '';
      var opt0 = el('option', null, t('requestPage.chooseService'));
      opt0.value = '';
      sel.appendChild(opt0);
      (get('servicesPage.units') || []).forEach(function (u) {
        var o = el('option', null, pick(u.title, lang));
        o.value = pick(u.title, lang);
        sel.appendChild(o);
      });
      var other = el('option', null, t('requestPage.other'));
      other.value = pick({ ar: 'خدمة أخرى', en: 'Other' }, lang);
      sel.appendChild(other);
      var preset = new URLSearchParams(location.search).get('service');
      if (preset) {
        var match = (get('servicesPage.units') || []).filter(function (u) { return u.id === preset; })[0];
        if (match) sel.value = pick(match.title, lang);
      }
    }
  }

  function submitForm(e) {
    e.preventDefault();
    var form = e.currentTarget;
    var name = $('#reqName').value.trim();
    var email = $('#reqEmail').value.trim();
    var service = $('#reqService').value;
    var message = $('#reqMessage').value.trim();
    var err = $('#reqError');
    if (err) { err.hidden = true; err.textContent = ''; }
    if (!name || !email || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) {
      if (err) {
        err.hidden = false;
        err.textContent = pick({
          ar: 'تحقق من الاسم والبريد ووصف المشروع. البريد يجب أن يكون صحيحًا.',
          en: 'Check the name, email and description. The email needs to be valid.'
        }, lang);
      }
      return;
    }
    var cfg = get('form') || {};
    var fields = cfg.fields || {};
    var body = new URLSearchParams();
    body.set(fields.name, name);
    body.set(fields.email, email);
    body.set(fields.service, service || '');
    body.set(fields.message, message);
    var btn = $('#reqSubmit');
    if (btn) { btn.disabled = true; btn.textContent = t('ui.sending'); }

    var done = function () {
      var panel = $('#reqDone');
      var wrap = $('#reqFormWrap');
      if (wrap) wrap.hidden = true;
      if (panel) { panel.hidden = false; panel.focus(); }
    };

    if (!cfg.endpoint) { done(); return; }
    fetch(cfg.endpoint, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: body.toString()
    }).then(done).catch(function () {
      if (btn) { btn.disabled = false; btn.textContent = t('ui.send'); }
      if (err) {
        err.hidden = false;
        err.textContent = t('requestPage.errorBody');
      }
    });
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
    if (open) { var first = $('a', menu); if (first) first.focus(); }
    else { burger.focus(); }
  }

  /* ---------- language ---------- */
  function applyLang(next, remember) {
    lang = (next === 'en') ? 'en' : 'ar';
    var html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    if (remember !== false) { try { localStorage.setItem(STORE_KEY, lang); } catch (err) {} }
    $$('.lang__btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStatic();
    renderPage();
    buildForm();
    updateFallbackMail();
  }

  function renderPage() {
    buildHero();
    buildHomeServices();
    buildHomeWork();
    buildProcess();
    buildAboutPreview();
    buildTools();
    buildWhy();
    buildServiceUnits();
    buildFilters();
    buildWorkGrid();
    buildAboutPage();
    buildCase();
    if (page === 'services') buildProcess('#servicesProcess');
  }

  function updateFallbackMail() {
    var a = $('#reqMail');
    if (!a) return;
    var subject = pick({ ar: 'طلب خدمة', en: 'Service request' }, lang);
    a.href = 'mailto:nourhanmatwally09@gmail.com?subject=' + encodeURIComponent(subject);
  }

  /* ---------- motion ---------- */
  function observeReveals() {
    var sel = '.section__head, .scard, .gcard, .unit, .steps__item, .case__section, .figure, .about__media, .about__copy, .tools__head, .chips, .why li, .contact__copy, .contact__aside, .hero__visual, .ctaband__inner, .form__inner';
    var targets = $$(sel);
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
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
    $$('#mobileNav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    var form = $('#reqForm');
    if (form) form.addEventListener('submit', submitForm);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if ($('#mobileMenu') && !$('#mobileMenu').hidden) setMenu(false);
      }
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
    page = document.body.getAttribute('data-page') || 'home';
    fetch(BASE + 'content/site.json', { cache: 'no-cache' })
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

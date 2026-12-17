# Generates the static page shells. Content is rendered from content/site.json by app.js.
import os

MARK = ('<svg viewBox="0 0 116 96" role="presentation"><g fill="currentColor">'
        '<rect x="8" y="16" width="16" height="64"/><rect x="50" y="16" width="16" height="64"/><rect x="92" y="16" width="16" height="64"/>'
        '<polygon points="8,16 26,16 66,80 50,80"/><polygon points="50,16 66,16 87,80 71,80"/><polygon points="71,80 87,80 108,16 92,16"/>'
        '</g></svg>')

NAV = [('home', 'index.html'), ('about', 'about.html'), ('services', 'services.html'), ('portfolio', 'portfolio.html')]


def head(title, desc, base, canonical):
    return f'''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#F6F3ED">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:site_name" content="Nourhan Matwally | Digital Solutions">
<link rel="canonical" href="https://nourhanmatwally.github.io/nourhan-digital-solutions/{canonical}">
<link rel="icon" href="{base}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{base}assets/brand/favicon-olive.svg">
<link rel="preload" href="{base}assets/fonts/plex-arabic-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{base}assets/fonts/plex-arabic-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{base}assets/fonts/manrope-latin-400_800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{base}assets/css/fonts.css">
<link rel="stylesheet" href="{base}assets/css/styles.css">
<script>window.NDS_BASE = "{base}";</script>
<script src="{base}assets/js/app.js" defer></script>
</head>
'''


def header(base, active, page=None, project=None):
    def links(b):
        out = ''
        for key, href in NAV:
            cur = ' aria-current="page"' if key == active else ''
            out += f'<li><a href="{b}{href}"{cur} data-i18n="nav.{key}"></a></li>'
        return out

    attrs = f' data-page="{page or active}"'
    if project:
        attrs += f' data-project="{project}"'
    return f'''<body{attrs}>
<a class="skip" href="#main" data-i18n="a11y.skip">تخطي إلى المحتوى</a>

<header class="header" id="top">
  <div class="wrap header__inner">
    <a class="brand" href="{base}index.html" aria-label="Nourhan Matwally | Digital Solutions">
      <span class="brand__mark" aria-hidden="true">{MARK}</span>
      <span class="brand__text">
        <span class="brand__name">NOURHAN MATWALLY</span>
        <span class="brand__sub">DIGITAL SOLUTIONS</span>
      </span>
    </a>
    <nav class="nav" aria-label="Main" id="nav">
      <ul class="nav__list">{links(base)}
        <li><a class="nav__cta" href="{base}request.html" data-i18n="nav.request"></a></li>
      </ul>
    </nav>
    <div class="header__actions">
      <div class="lang" role="group" data-i18n-aria="a11y.langGroup" aria-label="Language">
        <button type="button" class="lang__btn is-active" data-lang="ar" aria-pressed="true">AR</button>
        <button type="button" class="lang__btn" data-lang="en" aria-pressed="false">EN</button>
      </div>
      <button type="button" class="burger" id="burger" aria-expanded="false" aria-controls="mobileMenu" aria-label="Open menu" data-i18n-aria="a11y.menuOpen">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>

<div class="mmenu" id="mobileMenu" hidden>
  <div class="mmenu__top">
    <span class="brand brand--sm">
      <span class="brand__mark" aria-hidden="true">{MARK}</span>
      <span class="brand__text"><span class="brand__name">NOURHAN MATWALLY</span><span class="brand__sub">DIGITAL SOLUTIONS</span></span>
    </span>
    <button type="button" class="mmenu__close" id="menuClose" aria-label="Close menu" data-i18n-aria="a11y.menuClose">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
    </button>
  </div>
  <nav class="mmenu__nav" aria-label="Mobile" id="mobileNav">
    <ul>{links(base)}
      <li><a href="{base}request.html" data-i18n="nav.request"></a></li>
    </ul>
  </nav>
  <div class="mmenu__foot">
    <div class="lang" role="group" aria-label="Language">
      <button type="button" class="lang__btn is-active" data-lang="ar" aria-pressed="true">AR</button>
      <button type="button" class="lang__btn" data-lang="en" aria-pressed="false">EN</button>
    </div>
    <a class="mmenu__mail" href="mailto:nourhanmatwally09@gmail.com">nourhanmatwally09@gmail.com</a>
  </div>
</div>
'''


def footer(base):
    return f'''<footer class="footer">
  <div class="wrap footer__grid">
    <div class="footer__brand">
      <span class="brand">
        <span class="brand__mark" aria-hidden="true">{MARK}</span>
        <span class="brand__text"><span class="brand__name">NOURHAN MATWALLY</span><span class="brand__sub">DIGITAL SOLUTIONS</span></span>
      </span>
      <p class="footer__tagline" data-i18n="brand.tagline"></p>
    </div>
    <nav class="footer__col" aria-labelledby="fNav">
      <p class="footer__h" id="fNav" data-i18n="footer.navTitle"></p>
      <ul>
        <li><a href="{base}index.html" data-i18n="nav.home"></a></li>
        <li><a href="{base}about.html" data-i18n="nav.about"></a></li>
        <li><a href="{base}services.html" data-i18n="nav.services"></a></li>
        <li><a href="{base}portfolio.html" data-i18n="nav.portfolio"></a></li>
        <li><a href="{base}request.html" data-i18n="nav.request"></a></li>
      </ul>
    </nav>
    <div class="footer__col">
      <p class="footer__h" data-i18n="footer.contactTitle"></p>
      <ul>
        <li><a href="mailto:nourhanmatwally09@gmail.com">nourhanmatwally09@gmail.com</a></li>
        <li class="muted" data-i18n="footer.location"></li>
      </ul>
    </div>
    <div class="footer__col">
      <p class="footer__h" data-i18n="footer.socialTitle"></p>
      <ul>
        <li><a href="https://www.linkedin.com/in/nourhan-matwally/" target="_blank" rel="noopener" data-i18n="footer.linkedin"></a></li>
        <li><a href="mailto:nourhanmatwally09@gmail.com" data-i18n="footer.email"></a></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer__bottom">
    <p data-i18n="footer.copyright"></p>
  </div>
</footer>
<noscript><div class="wrap" style="padding:2rem 0"><p>Nourhan Matwally | Digital Solutions — <a href="mailto:nourhanmatwally09@gmail.com">nourhanmatwally09@gmail.com</a></p></div></noscript>
</body>
</html>
'''


def phero(key):
    return f'''  <section class="phero">
    <div class="wrap">
      <p class="eyebrow eyebrow--ar phero__eyebrow" data-i18n="{key}.eyebrow"></p>
      <h1 class="phero__title" data-i18n="{key}.title"></h1>
      <p class="phero__lead" data-i18n="{key}.lead"></p>
    </div>
  </section>
'''


HOME_BODY = '''<main id="main">
  <section class="hero" aria-labelledby="heroTitle">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="eyebrow" dir="ltr" data-i18n="hero.eyebrow"></p>
        <h1 class="hero__title" id="heroTitle" data-i18n="hero.title"></h1>
        <p class="hero__lead" data-i18n="hero.lead"></p>
        <div class="hero__cta">
          <a class="btn btn--primary" href="services.html" data-i18n="hero.ctaPrimary"></a>
          <a class="btn btn--ghost" href="portfolio.html" data-i18n="hero.ctaSecondary"></a>
        </div>
      </div>
      <div class="hero__visual">
        <div class="plate">
          <span class="plate__seal" aria-hidden="true">__MARK__</span>
          <div class="plate__mark" aria-hidden="true">__MARK__</div>
          <p class="plate__label" data-i18n="brand.tagline"></p>
        </div>
        <div class="chipcard">
          <p class="chipcard__label" data-i18n="hero.panelLabel"></p>
          <ul class="chipcard__list" id="heroChips"></ul>
          <p class="chipcard__note" data-i18n="hero.panelNote"></p>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="services" aria-labelledby="servicesTitle">
    <div class="wrap">
      <header class="section__head">
        <p class="eyebrow eyebrow--ar" data-i18n="services.eyebrow"></p>
        <h2 class="section__title" id="servicesTitle" data-i18n="services.title"></h2>
        <p class="section__lead" data-i18n="services.lead"></p>
      </header>
      <div class="services-home" id="homeServices"></div>
      <p style="margin-top:22px"><a class="btn btn--ghost" href="services.html" data-i18n="nav.services"></a></p>
    </div>
  </section>

  <section class="section section--alt" id="work" aria-labelledby="workTitle">
    <div class="wrap">
      <header class="section__head">
        <p class="eyebrow eyebrow--ar" data-i18n="portfolioPage.eyebrow"></p>
        <h2 class="section__title" id="workTitle" data-i18n="portfolioPage.title"></h2>
        <p class="section__lead" data-i18n="portfolioPage.lead"></p>
      </header>
      <div class="gallery" id="homeWork"></div>
      <p style="margin-top:22px"><a class="btn btn--ghost" href="portfolio.html" data-i18n="nav.portfolio"></a></p>
    </div>
  </section>

  <section class="section" id="process">
    <div class="wrap" id="homeProcess"></div>
  </section>

  <section class="section section--alt" id="about" aria-labelledby="aboutTitle">
    <div class="wrap about">
      <div class="about__media">
        <img src="assets/img/portrait-placeholder.svg" alt="" width="800" height="1000" loading="lazy">
        <p class="about__note" data-i18n="about.portraitNote"></p>
      </div>
      <div class="about__copy">
        <p class="eyebrow eyebrow--ar" data-i18n="about.eyebrow"></p>
        <h2 class="section__title" id="aboutTitle" data-i18n="about.title"></h2>
        <p data-i18n="about.bio1"></p>
        <p data-i18n="about.bio2"></p>
        <dl class="facts" id="aboutFacts"></dl>
        <p class="about__more"><a class="btn btn--ghost" href="about.html" data-i18n="about.link"></a></p>
      </div>
    </div>
  </section>

  <section class="section section--tight" id="tools" aria-labelledby="toolsTitle">
    <div class="wrap tools">
      <header class="tools__head">
        <p class="eyebrow eyebrow--ar" data-i18n="skills.eyebrow"></p>
        <h2 class="section__title section__title--sm" id="toolsTitle" data-i18n="skills.title"></h2>
        <p class="tools__lead" data-i18n="skills.lead"></p>
      </header>
      <ul class="chips" id="toolsList"></ul>
    </div>
  </section>

  <section class="section" id="why" aria-labelledby="whyTitle">
    <div class="wrap">
      <header class="section__head">
        <p class="eyebrow eyebrow--ar" data-i18n="why.eyebrow"></p>
        <h2 class="section__title" id="whyTitle" data-i18n="why.title"></h2>
      </header>
      <ol class="why" id="whyList"></ol>
    </div>
  </section>

  <section class="contact" id="contact" aria-labelledby="contactTitle">
    <div class="wrap contact__inner">
      <div class="contact__copy">
        <p class="eyebrow eyebrow--ar" data-i18n="contact.eyebrow"></p>
        <h2 class="contact__title" id="contactTitle" data-i18n="contact.title"></h2>
        <p class="contact__lead" data-i18n="contact.lead"></p>
        <div class="contact__cta">
          <a class="btn btn--light" href="request.html" data-i18n="contact.cta"></a>
          <a class="contact__mail" href="mailto:nourhanmatwally09@gmail.com">nourhanmatwally09@gmail.com</a>
        </div>
      </div>
      <div class="contact__aside">
        <p class="contact__label" data-i18n="contact.emailLabel"></p>
        <a class="contact__big" href="mailto:nourhanmatwally09@gmail.com">nourhanmatwally09@gmail.com</a>
        <p class="contact__small" data-i18n="contact.emailNote"></p>
      </div>
    </div>
  </section>
</main>
'''

SERVICES_BODY = phero('servicesPage') + '''
<main id="main">
  <div class="wrap" id="serviceUnits"></div>
  <section class="section section--alt"><div class="wrap" id="servicesProcess"></div></section>
  <section class="ctaband"><div class="wrap ctaband__inner">
    <h2 class="ctaband__title" data-i18n="servicesPage.ctaTitle"></h2>
    <a class="btn btn--primary" href="request.html" data-i18n="servicesPage.ctaButton"></a>
  </div></section>
</main>
'''

PORTFOLIO_BODY = phero('portfolioPage') + '''
<main id="main">
  <section class="section">
    <div class="wrap">
      <p class="eyebrow eyebrow--ar" data-i18n="portfolioPage.filtersLabel"></p>
      <div class="filters" id="filters" role="group" aria-label="Portfolio filters"></div>
      <div class="gallery" id="workGrid"></div>
    </div>
  </section>
</main>
'''

ABOUT_BODY = phero('aboutPage') + '''
<main id="main">
  <section class="section">
    <div class="wrap about-grid">
      <div>
        <div class="block about__portrait about__portrait--top">
          <div class="about__media">
            <img class="aboutPortrait" src="assets/img/portrait.jpg" alt="نورهان متولي في صورة شخصية" width="692" height="865" loading="lazy" decoding="async">
          </div>
        </div>
        <div class="block"><div id="aboutBio"></div></div>
        <div class="block">
          <h2 class="block__h" data-i18n="aboutPage.qualsTitle"></h2>
          <ul class="plain" id="aboutQuals"></ul>
        </div>
        <div class="block">
          <h2 class="block__h" data-i18n="aboutPage.expTitle"></h2>
          <div id="aboutExp"></div>
        </div>
        <div class="block">
          <h2 class="block__h" data-i18n="aboutPage.coursesTitle"></h2>
          <ul class="plain" id="aboutCourses"></ul>
        </div>
      </div>
      <div>
        <div class="block about__portrait about__portrait--side">
          <div class="about__media">
            <img class="aboutPortrait" src="assets/img/portrait.jpg" alt="نورهان متولي في صورة شخصية" width="692" height="865" loading="lazy" decoding="async">
          </div>
        </div>
        <div class="block">
          <h2 class="block__h" data-i18n="aboutPage.langTitle"></h2>
          <div id="aboutLangs"></div>
        </div>
        <div class="block">
          <h2 class="block__h" data-i18n="aboutPage.memberTitle"></h2>
          <p id="aboutMember"></p>
        </div>
        <div class="block">
          <h2 class="block__h" data-i18n="aboutPage.connectTitle"></h2>
          <p><a class="btn btn--ghost" href="https://www.linkedin.com/in/nourhan-matwally/" target="_blank" rel="noopener">LinkedIn</a></p>
        </div>
        <div class="block">
          <h2 class="block__h" data-i18n="aboutPage.approachTitle"></h2>
          <ol class="steps" id="aboutApproach"></ol>
        </div>
      </div>
    </div>
  </section>
  <section class="ctaband"><div class="wrap ctaband__inner">
    <h2 class="ctaband__title" data-i18n="aboutPage.ctaTitle"></h2>
    <a class="btn btn--primary" href="request.html" data-i18n="nav.request"></a>
  </div></section>
</main>
'''

REQUEST_BODY = phero('requestPage') + '''
<main id="main">
  <section class="section">
    <div class="wrap">
      <div class="form" id="reqFormWrap">
        <form class="form__inner" id="reqForm" novalidate>
          <div class="field">
            <label class="field__label" for="reqName"><span data-i18n="requestPage.labels.name"></span> <span class="field__req">*</span></label>
            <input id="reqName" name="name" type="text" autocomplete="name" required data-i18n-placeholder="requestPage.placeholders.name">
          </div>
          <div class="field">
            <label class="field__label" for="reqEmail"><span data-i18n="requestPage.labels.email"></span> <span class="field__req">*</span></label>
            <input id="reqEmail" name="email" type="email" autocomplete="email" required data-i18n-placeholder="requestPage.placeholders.email">
          </div>
          <div class="field">
            <label class="field__label" for="reqService" data-i18n="requestPage.labels.service"></label>
            <select id="reqService" name="service"></select>
          </div>
          <div class="field">
            <label class="field__label" for="reqMessage"><span data-i18n="requestPage.labels.message"></span> <span class="field__req">*</span></label>
            <textarea id="reqMessage" name="message" required data-i18n-placeholder="requestPage.placeholders.message"></textarea>
          </div>
          <p class="form__err" id="reqError" hidden></p>
          <div><button class="btn btn--primary" id="reqSubmit" type="submit" data-i18n="ui.send"></button></div>
          <p class="form__note" data-i18n="requestPage.privacy"></p>
        </form>
        <p class="form__fallback"><span data-i18n="requestPage.fallback"></span> <a id="reqMail" href="mailto:nourhanmatwally09@gmail.com">nourhanmatwally09@gmail.com</a></p>
      </div>
      <div class="notice" id="reqDone" hidden tabindex="-1">
        <h2 class="notice__title" data-i18n="requestPage.successTitle"></h2>
        <p class="notice__body" data-i18n="requestPage.successBody"></p>
        <p class="notice__body" style="margin-top:14px"><a href="index.html" data-i18n="ui.backHome"></a></p>
      </div>
    </div>
  </section>
</main>
'''


def case_body(slug):
    return f'''<main id="main">
  <section class="phero">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb">
        <a href="../portfolio.html" data-i18n="nav.portfolio"></a><span>/</span><span data-project-title="{slug}"></span>
      </nav>
      <p class="eyebrow eyebrow--ar phero__eyebrow" data-i18n="caseLabels.real"></p>
      <h1 class="phero__title" data-project-title="{slug}"></h1>
      <p class="phero__lead" data-project-summary="{slug}"></p>
      <div class="case-meta">
        <div><p class="case-meta__k" data-i18n="caseLabels.role"></p><p class="case-meta__v" data-project-role="{slug}"></p></div>
        <div><p class="case-meta__k" data-i18n="caseLabels.period"></p><p class="case-meta__v" data-project-period="{slug}"></p></div>
        <div><p class="case-meta__k" data-i18n="caseLabels.type"></p><p class="case-meta__v" data-project-meta="{slug}"></p></div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="wrap case" id="caseBody"></div>
  </section>
  <section class="ctaband"><div class="wrap ctaband__inner">
    <h2 class="ctaband__title" data-i18n="servicesPage.ctaTitle"></h2>
    <a class="btn btn--primary" href="../request.html" data-i18n="nav.request"></a>
  </div></section>
</main>
'''

NOTFOUND = '''<main id="main">
  <section class="phero">
    <div class="wrap">
      <p class="eyebrow eyebrow--ar phero__eyebrow">404</p>
      <h1 class="phero__title">الصفحة غير موجودة · Page not found</h1>
      <p class="phero__lead">الرابط الذي طلبته لم يعد موجودًا. يمكنك العودة إلى الصفحة الرئيسية.<br>The link you followed does not exist. You can go back to the home page.</p>
      <p style="margin-top:22px"><a class="btn btn--primary" href="/nourhan-digital-solutions/index.html">الرئيسية · Home</a></p>
    </div>
  </section>
</main>
'''

PAGES = [
    ('index.html', 'home', 'نورهان متولي | حلول رقمية', 'حلول تعليمية وبحثية ورقمية تجمع بين المعرفة الأكاديمية والإبداع والتكنولوجيا.', '', HOME_BODY),
    ('services.html', 'services', 'الخدمات | نورهان متولي', 'أربع وحدات خدمة: التصميم التعليمي، التصميم الرقمي، الخدمات البحثية، الحلول الرقمية.', 'services.html', SERVICES_BODY),
    ('portfolio.html', 'portfolio', 'أعمالي | نورهان متولي', 'دراسة حالة SKIP وأعمال مختارة في التصميم التعليمي والرقمي.', 'portfolio.html', PORTFOLIO_BODY),
    ('about.html', 'about', 'من أنا | نورهان متولي', 'أخصائية تكنولوجيا تعليم ومصممة تعليمية: المؤهلات والخبرة والأدوات.', 'about.html', ABOUT_BODY),
    ('request.html', 'request', 'طلب خدمة | نورهان متولي', 'أرسل تفاصيل مشروعك وأرد خلال يوم عمل.', 'request.html', REQUEST_BODY),
    ('404.html', 'home', 'الصفحة غير موجودة | نورهان متولي', 'الصفحة غير موجودة.', '404.html', NOTFOUND),
]

for path, active, title, desc, canonical, body in PAGES:
    html = head(title, desc, '', canonical) + header('', active) + body.replace('__MARK__', MARK) + footer('')
    open(path, 'w', encoding='utf-8').write(html)
    print('wrote', path)

os.makedirs('work', exist_ok=True)
for slug, title in [('skip', 'SKIP — مهارات الفصل الافتراضي'), ('e-guide', 'الدليل الإلكتروني')]:
    html = head(f'{title} | نورهان متولي', 'دراسة حالة من عمل نورهان متولي.', '../', f'work/{slug}.html')
    html += header('../', 'portfolio', page='work', project=slug)
    html += case_body(slug).replace('__MARK__', MARK) + footer('../')
    open(f'work/{slug}.html', 'w', encoding='utf-8').write(html)
    print('wrote work/%s.html' % slug)

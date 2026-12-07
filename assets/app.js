/* ============================================================
   Portfolio — routing, language, preview, contact
   ============================================================ */
(function () {
  'use strict';

  var LANG_KEY = 'pf-lang';
  var lang = 'ar';
  try { lang = localStorage.getItem(LANG_KEY) || 'ar'; } catch (e) { lang = 'ar'; }
  if (lang !== 'en' && lang !== 'ar') lang = 'ar';

  var app = document.getElementById('app');
  var previewRoot = document.getElementById('preview-root');

  function t(obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.ar || obj.en || '';
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function projectBySlug(slug) {
    for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i].slug === slug) return PROJECTS[i];
    return null;
  }
  function pathNow() { return location.pathname.replace(/\/+$/, ''); }
  function isProjectsPath() { var p = pathNow(); return p === '/projects' || p.indexOf('/work/') === 0; }
  function isMyPath() { return pathNow() === '/my'; }
  function isArticlesPath() { var p = pathNow(); return p === '/articles' || p.indexOf('/article/') === 0; }
  function isHomePath() { return pathNow() === '' || pathNow() === '/index.html'; }

  /* ---------- icons ---------- */
  var I = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.86 9.86 0 0 0 4.68 1.2h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.47 2 12.04 2Zm5.78 14.02c-.24.68-1.42 1.3-1.96 1.36-.5.06-1.1.08-1.76-.12-1.7-.5-3.5-1.84-4.68-3.52-.86-1.22-1.14-2.28-1.2-2.78-.06-.56.32-1.16.7-1.5.2-.18.42-.26.6-.26h.42c.2 0 .36.02.5.34.18.4.6 1.46.66 1.58.06.12.1.26.02.42-.08.16-.16.28-.3.44-.14.16-.28.28-.4.44-.12.14-.24.28-.1.52.14.24.62 1.02 1.34 1.66.92.82 1.62 1.08 1.86 1.2.24.12.38.1.52-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.18 1.26Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.6 7.2 8.4 6 8.4-6"/></svg>',
    tg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 4.3 2.9 11.5c-.9.35-.9 1.6.02 1.9l4.5 1.46 1.72 5.2c.24.72 1.2.9 1.68.3l2.4-3.02 4.6 3.38c.6.44 1.46.12 1.63-.6l3.2-14.4c.18-.82-.63-1.5-1.4-1.2Zm-3.1 3.5-7.6 6.8c-.2.18-.32.42-.35.68l-.28 2.3-1.2-3.62 9.03-6.5c.5-.36.98.32.4.34Z"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M9 6l-6 6 6 6"/><path d="M3 12h18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    design: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 20s.6-3.6 2.2-5.2L15 6a2.6 2.6 0 0 1 3.7 3.7L10 18.4C8.4 20 4.8 20 4.8 20Z"/><path d="M13.4 7.6 16.9 11"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16v-4M12.5 16V8M17 16v-6"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="6" r="2.6"/><circle cx="17.5" cy="18" r="2.6"/><path d="m8.4 10.8 6.8-3.4M8.4 13.2l6.8 3.4"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m8.5 8-4 4 4 4"/><path d="m15.5 8 4 4-4 4"/></svg>',
    li: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V21h3.38V8.5ZM5.25 3a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 21h-3.37v-6.1c0-1.53-.55-2.57-1.9-2.57-1.04 0-1.66.7-1.93 1.38-.1.24-.13.58-.13.92V21H9.74s.05-11.36 0-12.5h3.37v1.77c.45-.7 1.25-1.7 3.05-1.7 2.23 0 3.9 1.46 3.9 4.58V21Z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.87.24-1.46 1.49-1.46H17V4.44C16.72 4.4 15.77 4.32 14.66 4.32c-2.3 0-3.87 1.4-3.87 3.98v2.2H8.2v3h2.59V21h2.71Z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none"/></svg>',
    th: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.19 24h-.01c-3.58-.02-6.33-1.2-8.18-3.51C2.35 18.44 1.5 15.59 1.47 12.01v-.02c.03-3.58.88-6.43 2.53-8.48C5.85 1.2 8.6.02 12.18 0h.01c2.75.02 5.05.73 6.83 2.1 1.68 1.29 2.86 3.13 3.51 5.47l-2.04.57c-1.11-3.96-3.9-5.98-8.31-6.02-2.91.03-5.11.94-6.54 2.72-1.33 1.65-2.02 4.06-2.05 7.16.03 3.09.72 5.5 2.06 7.16 1.43 1.78 3.63 2.7 6.54 2.72 2.62-.02 4.36-.63 5.8-2.05 1.65-1.61 1.62-3.59 1.09-4.8-.31-.71-.87-1.3-1.63-1.75-.19 1.35-.62 2.45-1.29 3.27-.89 1.1-2.14 1.7-3.73 1.79-1.2.07-2.36-.22-3.26-.8-1.06-.69-1.68-1.74-1.75-2.96-.07-1.19.41-2.29 1.33-3.08.88-.76 2.12-1.21 3.58-1.29a13.9 13.9 0 0 1 3.02.14c-.13-.74-.38-1.33-.75-1.76-.51-.59-1.31-.88-2.36-.89h-.03c-.84 0-1.99.23-2.72 1.32l-1.83-1.23c.98-1.45 2.57-2.26 4.48-2.26h.04c3.19.02 5.1 1.98 5.29 5.39.11.05.22.09.32.14 1.49.7 2.58 1.76 3.07 3.07.8 2.02.87 5.39-1.9 8.1-1.79 1.76-3.99 2.55-7.05 2.57Zm0-9.57c-.19 0-.38 0-.57.02-.87.05-1.6.32-2.11.8-.42.39-.63.9-.6 1.44.06 1.13 1.1 1.76 2.3 1.75h.04c1.29-.06 2.16-.85 2.48-2.26.09-.39.12-.77.08-1.14a9.7 9.7 0 0 0-1.62-.61Z"/></svg>',
    x2: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.53 3h3.02l-6.6 7.54L21.7 21h-6.02l-4.72-6.17L5.56 21H2.54l7.06-8.07L2.3 3h6.17l4.27 5.64L17.53 3Zm-1.06 16.2h1.67L7.6 4.7H5.81l10.66 14.5Z"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="3.1"/><path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l1.9-1.4-1.9-3.3-2.2.9a7.6 7.6 0 0 0-2.6-1.5L14.2 2h-4.4l-.4 2.2A7.6 7.6 0 0 0 6.8 5.7l-2.2-.9-1.9 3.3 1.9 1.4a7.6 7.6 0 0 0 0 3l-1.9 1.4 1.9 3.3 2.2-.9a7.6 7.6 0 0 0 2.6 1.5l.4 2.2h4.4l.4-2.2a7.6 7.6 0 0 0 2.6-1.5l2.2.9 1.9-3.3-1.9-1.4Z"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 3.4 2.9 10.6c-.9.34-.9 1.6.02 1.9l4.6 1.5 1.7 5.2c.24.72 1.2.9 1.68.3l2.3-2.9 4.4 3.2c.6.44 1.45.12 1.62-.6l3.2-14.3c.18-.82-.62-1.5-1.4-1.2Z"/></svg>'
  };
  function icon(name) { return I[name] || I.design; }

  /* ---------- shared bits ---------- */
  function nameParts() {
    var parts = t(SITE.name).split(' ').filter(Boolean);
    if (parts.length < 2) return { first: parts.join(' '), last: '' };
    var last = parts.pop();
    return { first: parts.join(' '), last: last };
  }

  function portrait(extra) {
    return '' +
      '<div class="portrait ' + (extra || '') + '">' +
        '<div class="portrait-inner">' +
          '<span class="portrait-mono">' + esc(HERO.initials) + '</span>' +
          '<img src="' + esc(HERO.photo) + '" alt="' + esc(t(SITE.name)) + '" onerror="this.remove()">' +
        '</div>' +
      '</div>';
  }

  function waLink(text) {
    return SITE.whatsapp + (text ? ('?text=' + encodeURIComponent(text)) : '');
  }

  /* لوحة التحكم: بتتحط في الصفحة بس لما يكون صاحب الموقع مسجل دخول */
  function adminBtn() {
    return '<a class="head-admin" href="/admin" title="لوحة التحكم" aria-label="لوحة التحكم">' + I.gear + '</a>';
  }
  function adminFootLink() {
    return '<a class="foot-admin" href="/admin">' + I.gear + '<span>لوحة التحكم</span></a>';
  }

  /* ---------- header ---------- */
  function headerHTML() {
    var navItems = [
      { href: '/', label: t(UI.home), on: isHomePath() },
      { href: '/my', label: t(UI.my), on: isMyPath() },
      { href: '/projects', label: t(UI.projects), on: isProjectsPath() },
      { href: '/articles', label: t(UI.articles), on: isArticlesPath() },
      { href: '/#services', label: t(UI.services), on: false },
      { href: '/#contact', label: t(UI.contact), on: false }
    ];
    return '' +
      '<header class="site-head" id="head"><div class="wrap head-in">' +
        '<a class="brand" href="/" data-link dir="ltr"><span>MA</span><i>.</i></a>' +
        '<nav class="nav" id="nav">' +
          navItems.map(function (n) {
            return '<a href="' + n.href + '" data-link' + (n.on ? ' class="is-active"' : '') + '>' + esc(n.label) + '</a>';
          }).join('') +
        '</nav>' +
        '<div class="head-tools">' +
          (window.__pfOwner ? adminBtn() : '') +
          '<a class="btn btn-primary btn-sm head-cta" href="' + esc(waLink('')) + '" target="_blank" rel="noopener">' + esc(t(UI.letsTalk)) + '</a>' +
          '<button class="lang-btn" id="lang-btn" type="button" aria-label="Language">' + esc(t(UI.lang)) + '</button>' +
          '<button class="menu-btn" id="menu-btn" type="button" aria-label="' + esc(t(UI.menu)) + '" aria-expanded="false">' + I.menu + '</button>' +
        '</div>' +
      '</div></header>';
  }

  function footerHTML() {
    return '' +
      '<footer class="site-foot"><div class="wrap foot-in">' +
        '<div>' +
          '<p class="foot-name">' + esc(t(SITE.name)) + '</p>' +
          '<p class="foot-role">' + esc(t(SITE.role)) + '</p>' +
        '</div>' +
        '<div class="foot-links">' +
          '<a href="mailto:' + esc(SITE.email) + '">' + I.mail + esc(SITE.email) + '</a>' +
          '<a href="' + esc(SITE.whatsapp) + '" target="_blank" rel="noopener">' + I.wa + esc(t(UI.whatsapp)) + '</a>' +
          '<a href="' + esc(SITE.telegram) + '" target="_blank" rel="noopener">' + I.tg + esc(t(UI.telegram)) + '</a>' +
          '<a href="' + esc(SITE.linkedin) + '" target="_blank" rel="noopener">' + I.li + esc(t(UI.linkedin)) + '</a>' +
          '<a href="' + esc(SITE.facebook) + '" target="_blank" rel="noopener">' + I.fb + esc(t(UI.facebook)) + '</a>' +
          '<a href="' + esc(SITE.instagram) + '" target="_blank" rel="noopener">' + I.ig + esc(t(UI.instagram)) + '</a>' +
          '<a href="' + esc(SITE.threads) + '" target="_blank" rel="noopener">' + I.th + esc(t(UI.threads)) + '</a>' +
          '<a href="' + esc(SITE.x) + '" target="_blank" rel="noopener">' + I.x2 + esc(t(UI.x)) + '</a>' +
          (window.__pfOwner ? adminFootLink() : '') +
        '</div>' +
        '<p class="foot-legal">© ' + new Date().getFullYear() + ' ' + esc(t(SITE.name)) + ' — ' + esc(t(UI.rights)) + '</p>' +
      '</div></footer>';
  }

  /* ---------- cards ---------- */
  function workCard(p) {
    return '' +
      '<article class="wcard">' +
        '<a class="wcard-media" href="/work/' + esc(p.slug) + '" data-link aria-label="' + esc(t(p.name)) + '">' +
          '<img src="' + esc(p.shots[0].src) + '" alt="' + esc(t(p.shots[0].alt)) + '" loading="lazy" decoding="async" width="760" height="1093">' +
        '</a>' +
        '<div class="wcard-body">' +
          '<span class="wcard-type"><i class="live-dot"></i>' + esc(t(p.type)) + '</span>' +
          '<h3><a href="/work/' + esc(p.slug) + '" data-link>' + esc(t(p.name)) + '</a></h3>' +
          '<p class="wcard-sum">' + esc(t(p.summary)) + '</p>' +
          '<div class="wcard-actions">' +
            '<button class="btn btn-blue btn-sm" type="button" data-preview="' + esc(p.slug) + '">' + esc(t(UI.preview)) + '</button>' +
            '<a class="btn btn-line btn-sm" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(t(UI.openSite)) + I.ext + '</a>' +
            '<a class="btn btn-quiet btn-sm" href="/work/' + esc(p.slug) + '" data-link>' + esc(t(UI.details)) + '</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  /* ---------- home ---------- */
  function heroHTML() {
    var np = nameParts();
    return '' +
      '<section class="hero">' +
        '<div class="wrap hero-grid">' +
          '<div class="hero-copy">' +
            '<p class="hero-kicker">' + esc(t(HERO.kicker)) + '</p>' +
            '<h1 class="hero-name">' + esc(np.first) + (np.last ? ' <span>' + esc(np.last) + '</span>' : '') + '</h1>' +
            '<p class="hero-title">' + esc(t(HERO.title)) + '</p>' +
            '<p class="hero-line">' + esc(t(HERO.line)) + '</p>' +
            '<div class="hero-actions">' +
              '<a class="btn btn-primary" href="/projects" data-link>' + esc(t(HERO.ctaPrimary)) + I.arrow + '</a>' +
              '<a class="btn btn-outline" href="' + esc(waLink('')) + '" target="_blank" rel="noopener">' + I.wa + esc(t(HERO.ctaSecondary)) + '</a>' +
            '</div>' +
            '<div class="socials">' +
              '<a href="' + esc(waLink('')) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + I.wa + '</a>' +
              '<a href="mailto:' + esc(SITE.email) + '" aria-label="Email">' + I.mail + '</a>' +
              '<a href="' + esc(SITE.telegram) + '" target="_blank" rel="noopener" aria-label="Telegram">' + I.tg + '</a>' +
              '<a href="' + esc(SITE.linkedin) + '" target="_blank" rel="noopener" aria-label="LinkedIn">' + I.li + '</a>' +
              '<a href="' + esc(SITE.facebook) + '" target="_blank" rel="noopener" aria-label="Facebook">' + I.fb + '</a>' +
              '<a href="' + esc(SITE.instagram) + '" target="_blank" rel="noopener" aria-label="Instagram">' + I.ig + '</a>' +
              '<a href="' + esc(SITE.threads) + '" target="_blank" rel="noopener" aria-label="Threads">' + I.th + '</a>' +
              '<a href="' + esc(SITE.x) + '" target="_blank" rel="noopener" aria-label="X">' + I.x2 + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="hero-photo">' +
            portrait('') +
            '<span class="badge"><i></i>' + esc(t(HERO.badge)) + '</span>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function rolesHTML() {
    if (!BIO.experience || !BIO.experience.length) return '';
    return '<ul class="roles">' +
      BIO.experience.map(function (r) {
        var period = t(r.period);
        return '<li class="role">' +
          '<span class="role-org">' + esc(t(r.org)) + '</span>' +
          '<span class="role-title">' + esc(t(r.role)) + '</span>' +
          (period ? '<span class="role-period" dir="auto">' + esc(period) + '</span>' : '') +
        '</li>';
      }).join('') +
    '</ul>';
  }

  function primarySkillsHTML() {
    var sk = BIO.skills && BIO.skills.primary;
    if (!sk || !sk.length) return '';
    return '<div class="chips-block">' +
      '<span class="chips-label">' + esc(t(BIO.primarySkillsLabel)) + '</span>' +
      '<ul class="chips">' + sk.map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join('') + '</ul>' +
    '</div>';
  }

  function aboutHTML() {
    return '' +
      '<section class="sec" id="about"><div class="wrap about-grid">' +
        '<div class="about-photo">' + portrait('light') + '</div>' +
        '<div class="about-copy">' +
          '<span class="eyebrow">' + esc(t(ABOUT.label)) + '</span>' +
          '<h2 class="sec-title">' + esc(t(ABOUT.heading)) + '</h2>' +
          '<p>' + esc(t(BIO.lead)) + '</p>' +
          '<p>' + esc(t(BIO.paragraphs[0])) + '</p>' +
          rolesHTML() +
          '<a class="link-more" href="/my" data-link>' + esc(t(UI.readMore)) + I.arrow + '</a>' +
        '</div>' +
        '<div class="about-skills">' +
          '<span class="eyebrow">' + esc(t(ABOUT.skillsLabel)) + '</span>' +
          '<ul class="skills-list">' +
            SKILLS.map(function (s) {
              return '<li class="skill">' + icon(s.icon) + '<span>' + esc(t(s.name)) + '</span></li>';
            }).join('') +
          '</ul>' +
          primarySkillsHTML() +
        '</div>' +
      '</div></section>';
  }

  function servicesHTML() {
    return '' +
      '<section class="sec white" id="services"><div class="wrap">' +
        '<div class="sec-head">' +
          '<span class="eyebrow">' + esc(t(SERVICES.label)) + '</span>' +
          '<h2 class="sec-title">' + esc(t(SERVICES.heading)) + '</h2>' +
          '<p class="sec-sub">' + esc(t(SERVICES.sub)) + '</p>' +
        '</div>' +
        '<div class="cards">' +
          SERVICES.items.map(function (s) {
            return '<article class="svc">' +
              '<span class="svc-icon">' + icon(s.icon) + '</span>' +
              '<h3>' + esc(t(s.name)) + '</h3>' +
              '<p>' + esc(t(s.desc)) + '</p>' +
            '</article>';
          }).join('') +
        '</div>' +
      '</div></section>';
  }

  function worksHTML() {
    return '' +
      '<section class="sec" id="work"><div class="wrap">' +
        '<div class="sec-head split">' +
          '<div>' +
            '<span class="eyebrow">' + esc(t(WORKS.label)) + '</span>' +
            '<h2 class="sec-title">' + esc(t(WORKS.heading)) + '</h2>' +
            '<p class="sec-sub">' + esc(t(WORKS.sub)) + '</p>' +
          '</div>' +
          '<a class="btn btn-line btn-sm" href="/projects" data-link>' + esc(t(UI.viewAll)) + I.arrow + '</a>' +
        '</div>' +
        '<div class="works">' + PROJECTS.map(workCard).join('') + '</div>' +
      '</div></section>';
  }

  function statsHTML() {
    return '' +
      '<section class="sec tight"><div class="wrap"><div class="stats">' +
        STATS.items.map(function (s) {
          return '<div class="stat"><b dir="ltr">' + esc(s.value) + '</b><span>' + esc(t(s.label)) + '</span></div>';
        }).join('') +
      '</div></div></section>';
  }

  function contactHTML() {
    return '' +
      '<section class="contact" id="contact"><div class="wrap contact-grid">' +
        '<div class="contact-copy">' +
          '<span class="eyebrow light">' + esc(t(CONTACT.label)) + '</span>' +
          '<h2 class="sec-title">' + esc(t(CONTACT.heading)) + '</h2>' +
          '<p class="contact-line">' + esc(t(CONTACT.line)) + '</p>' +
          '<ul class="contact-list">' +
            '<li><a href="mailto:' + esc(SITE.email) + '">' + I.mail + '<span dir="ltr">' + esc(SITE.email) + '</span></a></li>' +
            '<li><a href="' + esc(waLink('')) + '" target="_blank" rel="noopener">' + I.wa + '<span dir="ltr">' + esc(SITE.phone) + '</span></a></li>' +
            '<li><a href="' + esc(SITE.telegram) + '" target="_blank" rel="noopener">' + I.tg + '<span>' + esc(t(UI.telegram)) + '</span></a></li>' +
            '<li><a href="' + esc(SITE.linkedin) + '" target="_blank" rel="noopener">' + I.li + '<span>' + esc(t(UI.linkedin)) + '</span></a></li>' +
            '<li><a href="' + esc(SITE.facebook) + '" target="_blank" rel="noopener">' + I.fb + '<span>' + esc(t(UI.facebook)) + '</span></a></li>' +
            '<li><a href="' + esc(SITE.instagram) + '" target="_blank" rel="noopener">' + I.ig + '<span>' + esc(t(UI.instagram)) + '</span></a></li>' +
            '<li><a href="' + esc(SITE.threads) + '" target="_blank" rel="noopener">' + I.th + '<span>' + esc(t(UI.threads)) + '</span></a></li>' +
            '<li><a href="' + esc(SITE.x) + '" target="_blank" rel="noopener">' + I.x2 + '<span>' + esc(t(UI.x)) + '</span></a></li>' +
          '</ul>' +
        '</div>' +
        '<form class="form" id="contact-form" novalidate>' +
          '<div class="form-row">' +
            '<label class="field"><span>' + esc(t(CONTACT.fields.name)) + '</span><input name="name" autocomplete="name"></label>' +
            '<label class="field"><span>' + esc(t(CONTACT.fields.email)) + '</span><input name="email" type="email" autocomplete="email" dir="ltr"></label>' +
          '</div>' +
          '<label class="field"><span>' + esc(t(CONTACT.fields.message)) + '</span><textarea name="message" rows="4"></textarea></label>' +
          '<p class="form-err" id="form-err" hidden>' + esc(t(CONTACT.empty)) + '</p>' +
          '<button class="btn btn-primary btn-wide" type="submit">' + I.send + esc(t(CONTACT.send)) + '</button>' +
          '<p class="note">' + esc(t(CONTACT.note)) + '</p>' +
        '</form>' +
      '</div></section>';
  }

  function renderHome() {
    app.innerHTML = headerHTML() +
      '<main>' + heroHTML() + aboutHTML() + servicesHTML() + worksHTML() + statsHTML() + contactHTML() + '</main>' +
      footerHTML();
    afterRender();
  }

  /* ---------- projects page ---------- */
  function renderProjects() {
    app.innerHTML = headerHTML() +
      '<main><section class="sec page"><div class="wrap">' +
        '<div class="sec-head">' +
          '<span class="eyebrow">' + esc(t(UI.projects)) + '</span>' +
          '<h1 class="sec-title page-title">' + esc(t(UI.projects)) + '</h1>' +
          '<p class="sec-sub">' + esc(t(UI.projectsSub)) + '</p>' +
        '</div>' +
        '<div class="works">' + PROJECTS.map(workCard).join('') + '</div>' +
      '</div></section></main>' + footerHTML();
    afterRender();
  }

  /* ---------- my page ---------- */
  function experienceHTML() {
    if (!BIO.experience || !BIO.experience.length) return '';
    return '<div class="my-block">' +
      '<span class="eyebrow">' + esc(t(BIO.experienceLabel)) + '</span>' +
      '<ul class="xp">' +
        BIO.experience.map(function (r) {
          var period = t(r.period), note = t(r.note);
          return '<li class="xp-item">' +
            '<div class="xp-head">' +
              '<h3>' + esc(t(r.role)) + '</h3>' +
              (period ? '<span class="xp-period" dir="auto">' + esc(period) + '</span>' : '') +
            '</div>' +
            '<p class="xp-org">' + esc(t(r.org)) + '</p>' +
            (note ? '<p class="xp-note">' + esc(note) + '</p>' : '') +
          '</li>';
        }).join('') +
      '</ul>' +
    '</div>';
  }

  function educationHTML() {
    if (!BIO.education || !BIO.education.length) return '';
    return '<div class="my-block">' +
      '<span class="eyebrow">' + esc(t(BIO.educationLabel)) + '</span>' +
      '<ul class="xp">' +
        BIO.education.map(function (e) {
          var period = t(e.period);
          return '<li class="xp-item">' +
            '<div class="xp-head">' +
              '<h3>' + esc(t(e.degree)) + '</h3>' +
              (period ? '<span class="xp-period" dir="auto">' + esc(period) + '</span>' : '') +
            '</div>' +
            '<p class="xp-org">' + esc(t(e.school)) + '</p>' +
          '</li>';
        }).join('') +
      '</ul>' +
    '</div>';
  }

  function mySkillsHTML() {
    var sk = BIO.skills;
    if (!sk) return '';
    var prim = (sk.primary || []).map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join('');
    var oth = (sk.other || []).map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join('');
    if (!prim && !oth) return '';
    return '<div class="my-block">' +
      '<span class="eyebrow">' + esc(t(BIO.skillsLabel)) + '</span>' +
      (prim ? '<p class="chips-label">' + esc(t(BIO.primarySkillsLabel)) + '</p><ul class="chips">' + prim + '</ul>' : '') +
      (oth ? '<p class="chips-label">' + esc(t(BIO.otherSkillsLabel)) + '</p><ul class="chips muted">' + oth + '</ul>' : '') +
    '</div>';
  }

  function renderMy() {
    app.innerHTML = headerHTML() +
      '<main><section class="sec page"><div class="wrap">' +
        '<div class="sec-head">' +
          '<span class="eyebrow">' + esc(t(UI.my)) + '</span>' +
          '<h1 class="sec-title page-title">' + esc(t(BIO.title)) + '</h1>' +
          '<p class="sec-sub">' + esc(t(SITE.name)) + ' · ' + esc(t(SITE.role)) + '</p>' +
        '</div>' +
        '<div class="my-grid">' +
          '<div class="my-photo">' + portrait('light') + '</div>' +
          '<div class="bio">' +
            '<p class="bio-lead">' + esc(t(BIO.lead)) + '</p>' +
            BIO.paragraphs.map(function (p) { return '<p>' + esc(t(p)) + '</p>'; }).join('') +
            '<div class="bio-actions">' +
              '<a class="btn btn-blue" href="' + esc(waLink('')) + '" target="_blank" rel="noopener">' + I.wa + esc(t(BIO.cta)) + '</a>' +
              '<a class="btn btn-line" href="' + esc(SITE.linkedin) + '" target="_blank" rel="noopener">' + I.li + esc(t(UI.linkedin)) + '</a>' +
              '<a class="btn btn-line" href="' + esc(SITE.facebook) + '" target="_blank" rel="noopener">' + I.fb + esc(t(UI.facebook)) + '</a>' +
              '<a class="btn btn-line" href="' + esc(SITE.instagram) + '" target="_blank" rel="noopener">' + I.ig + esc(t(UI.instagram)) + '</a>' +
              '<a class="btn btn-line" href="' + esc(SITE.threads) + '" target="_blank" rel="noopener">' + I.th + esc(t(UI.threads)) + '</a>' +
              '<a class="btn btn-line" href="' + esc(SITE.x) + '" target="_blank" rel="noopener">' + I.x2 + esc(t(UI.x)) + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        experienceHTML() + educationHTML() + mySkillsHTML() +
      '</div></section></main>' + footerHTML();
    afterRender();
    document.title = (lang === 'ar') ? 'نبذة عني — محمد القصاص' : 'About me — Mohamed Alkassas';
  }

  /* ---------- detail ---------- */
  function renderProject(p) {
    var scrollY = window.scrollY;
    app.innerHTML = headerHTML() +
      '<main><section class="sec page detail"><div class="wrap">' +
        '<a class="back" href="/projects" data-link>' + I.back + esc(t(UI.back)) + '</a>' +
        '<h1 class="page-title">' + esc(t(p.name)) + '</h1>' +
        '<div class="detail-meta">' +
          '<span class="pill">' + esc(t(UI.type)) + ': <b>' + esc(t(p.type)) + '</b></span>' +
          '<span class="pill" dir="ltr">' + esc(p.url.replace(/^https?:\/\//, '')) + '</span>' +
        '</div>' +
        '<div class="detail-actions">' +
          '<button class="btn btn-blue" type="button" data-preview="' + esc(p.slug) + '">' + esc(t(UI.preview)) + '</button>' +
          '<a class="btn btn-line" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(t(UI.openSite)) + I.ext + '</a>' +
        '</div>' +
        '<div class="detail-body">' +
          '<div class="detail-block"><h2>' + esc(t(UI.idea)) + '</h2><p>' + esc(t(p.idea)) + '</p></div>' +
          '<div class="detail-block"><h2>' + esc(t(UI.built)) + '</h2><ul class="built">' +
            t(p.built).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') +
          '</ul></div>' +
        '</div>' +
        '<div class="detail-block"><h2>' + esc(t(UI.shots)) + '</h2>' +
          '<div class="gallery-grid">' +
            p.shots.map(function (s) {
              return '<figure><img src="' + esc(s.src) + '" alt="' + esc(t(s.alt)) + '" loading="lazy" decoding="async" width="760" height="1093"></figure>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div></section></main>' + footerHTML();
    afterRender();
    if (scrollY) window.scrollTo(0, scrollY);
    if (p.shotCount > 1 && !p._mediaLoaded && window.PFStore && PFStore.media) {
      p._mediaLoaded = true;
      PFStore.media(p.slug).then(function (shots) {
        if (!shots || shots.length < 2) return;
        p.shots = shots.map(function (s) {
          return { src: s.src, alt: s.alt || p.name };
        });
        if (pathNow() === '/work/' + p.slug) renderProject(p);
      }).catch(function () {});
    }
  }

  /* ---------- articles ---------- */
  var MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtDate(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return String(iso || '');
    var y = m[1], mo = parseInt(m[2], 10) - 1, d = parseInt(m[3], 10);
    return (lang === 'ar') ? (d + ' ' + MONTHS_AR[mo] + ' ' + y) : (d + ' ' + MONTHS_EN[mo] + ' ' + y);
  }
  function articleById(id) {
    var list = (ARTICLES && ARTICLES.items) || [];
    for (var i = 0; i < list.length; i++) if (String(list[i].id) === String(id)) return list[i];
    return null;
  }
  function excerpt(txt, n) {
    var flat = String(txt || '').replace(/\s+/g, ' ').trim();
    if (flat.length <= n) return flat;
    return flat.slice(0, n).replace(/[\s،,.:]+$/, '') + '…';
  }
  function articleText(a) {
    var body = String(a.body || '');
    var title = String(a.title || '');
    if (title && body.indexOf(title) === 0) body = body.slice(title.length).replace(/^\s+/, '');
    return body;
  }
  function articleParas(a) {
    var body = articleText(a);
    var paras = body.split(/\n\s*\n/).map(function (p) { return p.replace(/\s+$/, ''); }).filter(function (p) { return p.trim() !== ''; });
    if (!paras.length) paras = [body];
    return paras.map(function (p) { return '<p class="article-p">' + esc(p) + '</p>'; }).join('');
  }
  function articleCard(a) {
    return '' +
      '<article class="acard">' +
        '<span class="acard-date">' + esc(fmtDate(a.date)) + '</span>' +
        '<h3><a href="/article/' + esc(a.id) + '" data-link>' + esc(a.title) + '</a></h3>' +
        '<p>' + esc(excerpt(articleText(a), 150)) + '</p>' +
        '<div class="acard-actions">' +
          '<a class="btn btn-blue btn-sm" href="/article/' + esc(a.id) + '" data-link>' + esc(t(ARTICLES.read)) + '</a>' +
          '<a class="btn btn-line btn-sm" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(t(ARTICLES.open)) + I.ext + '</a>' +
        '</div>' +
      '</article>';
  }

  function renderArticles() {
    var list = ((ARTICLES && ARTICLES.items) || []).slice().sort(function (a, b) {
      return String(b.date).localeCompare(String(a.date));
    });
    app.innerHTML = headerHTML() +
      '<main><section class="sec page articles-page"><div class="wrap">' +
        '<div class="sec-head">' +
          '<span class="eyebrow">' + esc(t(ARTICLES.label)) + '</span>' +
          '<h1 class="sec-title page-title">' + esc(t(ARTICLES.heading)) + '</h1>' +
          '<p class="sec-sub">' + esc(t(ARTICLES.sub)) + '</p>' +
          '<p class="sec-sub">' + esc(t(ARTICLES.note)) + '</p>' +
        '</div>' +
        '<div class="acards">' + list.map(articleCard).join('') + '</div>' +
      '</div></section></main>' + footerHTML();
    afterRender();
    document.title = (lang === 'ar') ? 'مقالات — محمد القصاص' : 'Articles — Mohamed Alkassas';
  }

  function renderArticle(a) {
    app.innerHTML = headerHTML() +
      '<main><section class="sec page"><div class="wrap">' +
        '<a class="back" href="/articles" data-link>' + I.back + esc(t(ARTICLES.back)) + '</a>' +
        '<h1 class="page-title">' + esc(a.title) + '</h1>' +
        '<div class="detail-meta">' +
          '<span class="pill">' + esc(fmtDate(a.date)) + '</span>' +
          '<span class="pill">LinkedIn</span>' +
        '</div>' +
        '<div class="article-body">' + articleParas(a) + '</div>' +
        '<div class="detail-actions">' +
          '<a class="btn btn-line" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(t(ARTICLES.open)) + I.ext + '</a>' +
        '</div>' +
      '</div></section></main>' + footerHTML();
    afterRender();
    document.title = a.title + ' — ' + t(SITE.name);
  }

  /* ---------- preview ---------- */
  var lastFocus = null;
  function openPreview(p) {
    lastFocus = document.activeElement;
    var overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = '' +
      '<div class="modal">' +
        '<div class="modal-bar">' +
          '<div class="modal-title">' +
            '<strong>' + esc(t(p.name)) + '</strong>' +
            '<span class="modal-url" dir="ltr">' + esc(p.url.replace(/^https?:\/\//, '')) + '</span>' +
          '</div>' +
          '<div class="modal-tools">' +
            '<a class="icon-btn" href="' + esc(p.url) + '" target="_blank" rel="noopener" title="' + esc(t(UI.openNewTab)) + '" aria-label="' + esc(t(UI.openNewTab)) + '">' + I.ext + '</a>' +
            '<button class="icon-btn" type="button" data-close title="' + esc(t(UI.close)) + '" aria-label="' + esc(t(UI.close)) + '">' + I.x + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="modal-frame">' +
          '<div class="modal-state"><div><div class="spinner"></div>' + esc(t(UI.loading)) + '</div></div>' +
        '</div>' +
      '</div>';

    previewRoot.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    var frame = overlay.querySelector('.modal-frame');
    var state = overlay.querySelector('.modal-state');
    var iframe = document.createElement('iframe');
    iframe.setAttribute('title', t(p.name));
    iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
    iframe.setAttribute('allow', 'fullscreen; clipboard-write');
    iframe.src = p.url;
    frame.appendChild(iframe);

    var done = false;
    var fallback = function () {
      if (done) return;
      done = true;
      state.classList.remove('is-hidden');
      state.innerHTML = '<div><p style="margin:0 0 14px">' + esc(t(UI.blocked)) + '</p>' +
        '<a class="btn btn-line" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(t(UI.openNewTab)) + I.ext + '</a></div>';
    };
    var timer = setTimeout(fallback, 14000);
    iframe.addEventListener('load', function () {
      done = true;
      clearTimeout(timer);
      state.classList.add('is-hidden');
    });

    function close() {
      clearTimeout(timer);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      overlay.remove();
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    overlay.querySelector('[data-close]').addEventListener('click', close);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    overlay.querySelector('[data-close]').focus();
  }

  /* ---------- shared ---------- */
  function afterRender() {
    document.getElementById('lang-btn').addEventListener('click', function () {
      lang = (lang === 'ar') ? 'en' : 'ar';
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
      applyLangAttrs();
      route();
    });

    var menuBtn = document.getElementById('menu-btn');
    var nav = document.getElementById('nav');
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { nav.classList.remove('open'); });
      });
    }

    app.querySelectorAll('[data-preview]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = projectBySlug(btn.getAttribute('data-preview'));
        if (p) openPreview(p);
      });
    });

    app.querySelectorAll('a[data-link]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        var url = new URL(a.getAttribute('href'), location.origin);
        if (url.origin !== location.origin) return;
        e.preventDefault();
        if (url.pathname === location.pathname && url.hash === location.hash) return;
        history.pushState({}, '', url.pathname + url.hash);
        route(true);
      });
    });

    var form = document.getElementById('contact-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameEl = form.elements['name'];
        var mailEl = form.elements['email'];
        var msgEl = form.elements['message'];
        var name = (nameEl.value || '').trim();
        var email = (mailEl.value || '').trim();
        var msg = (msgEl.value || '').trim();
        var err = document.getElementById('form-err');
        if (!name || !msg) {
          if (err) err.hidden = false;
          return;
        }
        if (err) err.hidden = true;
        var text = (lang === 'ar' ? 'الاسم: ' : 'Name: ') + name;
        if (email) text += '\n' + (lang === 'ar' ? 'الإيميل: ' : 'Email: ') + email;
        text += '\n\n' + msg;
        window.open(waLink(text), '_blank', 'noopener');
      });
    }
  }

  function applyLangAttrs() {
    var html = document.documentElement;
    html.lang = lang;
    html.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    document.title = (lang === 'ar')
      ? 'محمد القصاص — مواقع وحملات'
      : 'Mohamed Alkassas — Websites & Campaigns';
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', (lang === 'ar')
      ? 'مواقع اتعملت من الأول للآخر — كوين، أبو خليل، جميلة. افتح أي موقع وجرّبه من هنا.'
      : 'Sites built end to end — Queen, Abu Khalil, Jameela. Open any of them and try it right here.');
  }

  function scrollToHash() {
    if (!location.hash) return;
    var el = document.querySelector(location.hash);
    if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
  }

  function route(isPush) {
    var path = pathNow();
    var m = path.match(/^\/work\/([a-z0-9-]+)$/);
    var p = m ? projectBySlug(m[1]) : null;
    var am = path.match(/^\/article\/([0-9A-Za-z_-]+)$/);
    var art = am ? articleById(am[1]) : null;
    if (p) renderProject(p);
    else if (art) renderArticle(art);
    else if (path === '/articles') renderArticles();
    else if (path === '/projects') renderProjects();
    else if (path === '/my') renderMy();
    else renderHome();
    if (isPush) {
      if (location.hash) scrollToHash();
      else window.scrollTo({ top: 0, behavior: 'auto' });
    }
    var head = document.getElementById('head');
    if (head) {
      var onScroll = function () { head.classList.toggle('is-stuck', window.scrollY > 8); };
      window.removeEventListener('scroll', head._s || function () {});
      head._s = onScroll;
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  window.addEventListener('popstate', function () { route(); });

  /* ---------- live content ---------- */
  function same(a, b) {
    try { return JSON.stringify(a) === JSON.stringify(b); } catch (e) { return false; }
  }
  function setKeys(target, patch, keys) {
    var changed = false;
    if (!patch) return false;
    keys.forEach(function (k) {
      if (patch[k] === undefined || patch[k] === null || patch[k] === '') return;
      if (!same(target[k], patch[k])) { target[k] = patch[k]; changed = true; }
    });
    return changed;
  }
  function applyContent(c) {
    if (!c) return false;
    var changed = false;
    if (c.site) {
      if (setKeys(SITE, c.site, ['name', 'role', 'email', 'phone', 'whatsapp', 'telegram', 'linkedin', 'facebook', 'instagram', 'threads', 'x'])) changed = true;
      if (c.site.hero) { if (setKeys(HERO, c.site.hero, ['kicker', 'title', 'line', 'badge', 'photo'])) changed = true; }
      if (c.site.bio) { if (setKeys(BIO, c.site.bio, ['title', 'lead', 'paragraphs', 'cta', 'experience', 'education', 'skills', 'experienceLabel', 'educationLabel', 'skillsLabel', 'primarySkillsLabel', 'otherSkillsLabel'])) changed = true; }
      if (c.site.about) { if (setKeys(ABOUT, c.site.about, ['label', 'heading', 'skillsLabel'])) changed = true; }
      if (c.site.skills && c.site.skills.length && !same(SKILLS, c.site.skills)) { SKILLS = c.site.skills; changed = true; }
      if (c.site.services) { if (setKeys(SERVICES, c.site.services, ['label', 'heading', 'sub', 'items'])) changed = true; }
      if (c.site.stats) { if (setKeys(STATS, c.site.stats, ['label', 'items'])) changed = true; }
      if (c.site.works) { if (setKeys(WORKS, c.site.works, ['label', 'heading', 'sub'])) changed = true; }
      if (c.site.contact) { if (setKeys(CONTACT, c.site.contact, ['label', 'heading', 'line'])) changed = true; }
      if (c.site.articles) { if (setKeys(ARTICLES, c.site.articles, ['label', 'heading', 'sub', 'note', 'read', 'open', 'back', 'items'])) changed = true; }
      if (c.site.hero && c.site.hero.photo) HERO.photo = c.site.hero.photo;
    }
    if (c.projects && c.projects.length && !same(PROJECTS, c.projects)) {
      PROJECTS = c.projects;
      changed = true;
    }
    window.__pfSource = 'live';
    return changed;
  }
  function typing() {
    var el = document.activeElement;
    return !!(el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
  }

  function boot() {
    if (!window.PFStore) { window.__pfSource = 'seed'; applyLangAttrs(); route(); return; }
    var first = PFStore.cached();
    if (first) {
      applyContent(first);
      applyLangAttrs();
      route();
      PFStore.load().then(function (c) {
        if (!c) return;
        var changed = applyContent(c);
        if (changed && !typing()) route();
      }).catch(function () {});
      return;
    }
    var started = false;
    var go = function () { if (started) return; started = true; applyLangAttrs(); route(); };
    setTimeout(go, 1400);
    PFStore.load().then(function (c) {
      if (c) applyContent(c); else window.__pfSource = 'seed';
      go();
    }).catch(function () { window.__pfSource = 'seed'; go(); });
  }

  /* يتنادى من admin-auth.js لما نعرف إذا كان صاحب الموقع مسجل دخول */
  window.__pfOwnerSync = function (on) {
    window.__pfOwner = !!on;
    var tools = document.querySelector('.head-tools');
    var btn = document.querySelector('.head-admin');
    if (on && tools && !btn) tools.insertAdjacentHTML('afterbegin', adminBtn());
    if (!on && btn) btn.remove();
    var links = document.querySelector('.foot-links');
    var fl = document.querySelector('.foot-admin');
    if (on && links && !fl) links.insertAdjacentHTML('beforeend', adminFootLink());
    if (!on && fl) fl.remove();
  };

  boot();
})();

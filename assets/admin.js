/* ============================================================
   لوحة التحكم — تعديل محتوى الموقع والمشاريع
   الدخول بحساب جوجل صاحب الموقع فقط.
   ============================================================ */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import {
  getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut,
  setPersistence, browserLocalPersistence
} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';
import {
  getFirestore, doc, getDoc, setDoc, deleteDoc, collection, getDocs
} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js';

const OWNER = 'mohamedalkassas74@gmail.com';
const SITE_URL = 'https://alkassas-portfolio-17ed0.web.app';

const app = initializeApp({
  apiKey: 'AIzaSyA9HObm0X5sVgTX26yNIBpOCaI2ZubCkWE',
  authDomain: 'alkassas-portfolio-17ed0.firebaseapp.com',
  projectId: 'alkassas-portfolio-17ed0',
  storageBucket: 'alkassas-portfolio-17ed0.firebasestorage.app',
  messagingSenderId: '530494015115',
  appId: '1:530494015115:web:8156d8115b7154609b768e'
});
const auth = getAuth(app);
const db = getFirestore(app);

const root = document.getElementById('root');

let S = null;
let user = null;
let dirty = false;
let saving = false;
let active = 0;
let notice = null;

/* ---------------- helpers ---------------- */
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function getPath(o, p) { return p.split('.').reduce((x, k) => (x == null ? undefined : x[k]), o); }
function setPath(o, p, v) {
  const parts = p.split('.'); let t = o;
  for (let i = 0; i < parts.length - 1; i++) { if (t[parts[i]] == null) t[parts[i]] = {}; t = t[parts[i]]; }
  t[parts[parts.length - 1]] = v;
}
const clone = (o) => JSON.parse(JSON.stringify(o));
const pair = (o) => ({ ar: (o && o.ar) || '', en: (o && o.en) || '' });

const ICONS = ['design', 'chart', 'target', 'share', 'code'];

const TPL = {
  pair: { ar: '', en: '' },
  xp: { org: { ar: '', en: '' }, role: { ar: '', en: '' }, period: { ar: '', en: '' }, note: { ar: '', en: '' } },
  edu: { school: { ar: '', en: '' }, degree: { ar: '', en: '' }, period: { ar: '', en: '' } },
  skill: { icon: 'design', name: { ar: '', en: '' } },
  stat: { value: '', label: { ar: '', en: '' } },
  svc: { icon: 'design', name: { ar: '', en: '' }, desc: { ar: '', en: '' } },
  str: '',
  article: { id: '', date: '', url: '', title: '', body: '' }
};

/* ---------------- seed from data.js ---------------- */
function seedSite() {
  return {
    site: {
      name: pair(SITE.name), role: pair(SITE.role),
      email: SITE.email, phone: SITE.phone, whatsapp: SITE.whatsapp, telegram: SITE.telegram, linkedin: SITE.linkedin || '', facebook: SITE.facebook || '', instagram: SITE.instagram || '', threads: SITE.threads || '', x: SITE.x || ''
    },
    hero: {
      kicker: pair(HERO.kicker), title: pair(HERO.title), line: pair(HERO.line),
      badge: pair(HERO.badge), photo: HERO.photo
    },
    bio: {
      title: pair(BIO.title), lead: pair(BIO.lead),
      paragraphs: (BIO.paragraphs || []).map(pair), cta: pair(BIO.cta),
      experienceLabel: pair(BIO.experienceLabel), educationLabel: pair(BIO.educationLabel),
      skillsLabel: pair(BIO.skillsLabel), primarySkillsLabel: pair(BIO.primarySkillsLabel),
      otherSkillsLabel: pair(BIO.otherSkillsLabel),
      experience: (BIO.experience || []).map(x => ({ org: pair(x.org), role: pair(x.role), period: pair(x.period), note: pair(x.note) })),
      education: (BIO.education || []).map(x => ({ school: pair(x.school), degree: pair(x.degree), period: pair(x.period) })),
      skills: {
        primary: ((BIO.skills && BIO.skills.primary) || []).map(pair),
        other: ((BIO.skills && BIO.skills.other) || []).map(pair)
      }
    },
    about: { label: pair(ABOUT.label), heading: pair(ABOUT.heading), skillsLabel: pair(ABOUT.skillsLabel) },
    skills: (SKILLS || []).map(s => ({ icon: s.icon, name: pair(s.name) })),
    services: {
      label: pair(SERVICES.label), heading: pair(SERVICES.heading), sub: pair(SERVICES.sub),
      items: (SERVICES.items || []).map(s => ({ icon: s.icon, name: pair(s.name), desc: pair(s.desc) }))
    },
    stats: { label: pair(STATS.label), items: (STATS.items || []).map(s => ({ value: String(s.value), label: pair(s.label) })) },
    works: { label: pair(WORKS.label), heading: pair(WORKS.heading), sub: pair(WORKS.sub) },
    contact: { label: pair(CONTACT.label), heading: pair(CONTACT.heading), line: pair(CONTACT.line) },
    articles: {
      label: pair(ARTICLES.label), heading: pair(ARTICLES.heading), sub: pair(ARTICLES.sub), note: pair(ARTICLES.note),
      read: pair(ARTICLES.read), open: pair(ARTICLES.open), back: pair(ARTICLES.back),
      items: (ARTICLES.items || []).map(a => ({ id: String(a.id), date: a.date, url: a.url, title: a.title, body: a.body }))
    }
  };
}
function seedProjects() {
  return (PROJECTS || []).map((p, i) => ({
    slug: p.slug, order: i, url: p.url, accent: p.accent || '#2F6BF6', latin: p.latin || '',
    name: pair(p.name), type: pair(p.type), summary: pair(p.summary), idea: pair(p.idea),
    built: { ar: (p.built && p.built.ar) || [], en: (p.built && p.built.en) || [] },
    thumb: (p.shots && p.shots[0] && p.shots[0].src) || '',
    shots: (p.shots || []).map(s => ({ src: s.src, alt: pair(s.alt) }))
  }));
}

function normaliseSite(d) {
  const seed = seedSite();
  if (!d) return seed;
  const out = clone(seed);
  ['site', 'hero', 'bio', 'about', 'services', 'stats', 'works', 'contact'].forEach(k => {
    if (d[k]) Object.keys(d[k]).forEach(f => {
      const v = d[k][f];
      if (v === undefined || v === null) return;
      if (typeof v === 'string') out[k][f] = v;
      else if (Array.isArray(v)) out[k][f] = v;
      else if (typeof v === 'object') out[k][f] = { ar: v.ar || '', en: v.en || '' };
    });
  });
  if (Array.isArray(d.skills)) out.skills = d.skills.map(s => ({ icon: s.icon || 'design', name: pair(s.name) }));
  if (d.services && Array.isArray(d.services.items)) out.services.items = d.services.items.map(s => ({ icon: s.icon || 'design', name: pair(s.name), desc: pair(s.desc) }));
  if (d.stats && Array.isArray(d.stats.items)) out.stats.items = d.stats.items.map(s => ({ value: String(s.value == null ? '' : s.value), label: pair(s.label) }));
  if (d.articles && typeof d.articles === 'object') {
    const a = d.articles;
    ['label','heading','sub','note','read','open','back'].forEach(k => { if (a[k] && typeof a[k] === 'object') out.articles[k] = pair(a[k]); });
    if (Array.isArray(a.items)) out.articles.items = a.items.map(x => ({ id: String(x.id || ''), date: x.date || '', url: x.url || '', title: x.title || '', body: x.body || '' }));
  }
  if (d.bio && Array.isArray(d.bio.paragraphs)) out.bio.paragraphs = d.bio.paragraphs.map(pair);
  if (d.bio && Array.isArray(d.bio.experience)) out.bio.experience = d.bio.experience.map(x => ({ org: pair(x.org), role: pair(x.role), period: pair(x.period), note: pair(x.note) }));
  if (d.bio && Array.isArray(d.bio.education)) out.bio.education = d.bio.education.map(x => ({ school: pair(x.school), degree: pair(x.degree), period: pair(x.period) }));
  if (d.bio && d.bio.skills && typeof d.bio.skills === 'object') {
    out.bio.skills = {
      primary: Array.isArray(d.bio.skills.primary) ? d.bio.skills.primary.map(pair) : out.bio.skills.primary,
      other: Array.isArray(d.bio.skills.other) ? d.bio.skills.other.map(pair) : out.bio.skills.other
    };
  }
  return out;
}

async function loadState() {
  const siteDoc = await getDoc(doc(db, 'site', 'main'));
  const site = normaliseSite(siteDoc.exists() ? siteDoc.data() : null);

  let projects = [];
  try {
    const snap = await getDocs(collection(db, 'projects'));
    snap.forEach(d => {
      const p = d.data();
      projects.push({
        slug: p.slug || d.id, url: p.url || '', accent: p.accent || '#2F6BF6', latin: p.latin || '',
        name: pair(p.name), type: pair(p.type), summary: pair(p.summary), idea: pair(p.idea),
        built: { ar: (p.built && p.built.ar) || [], en: (p.built && p.built.en) || [] },
        thumb: p.thumb || '', shots: [],
        order: typeof p.order === 'number' ? p.order : 999
      });
    });
  } catch (e) { /* rules or network: fall back to seed */ }

  if (!projects.length) projects = seedProjects();
  projects.sort((a, b) => a.order - b.order);

  // load project images
  await Promise.all(projects.map(async p => {
    try {
      const m = await getDoc(doc(db, 'media', p.slug));
      if (m.exists() && Array.isArray(m.data().shots)) {
        p.shots = m.data().shots.map(s => ({ src: s.src, alt: pair(s.alt) }));
      }
    } catch (e) {}
    if (!p.shots.length && p.thumb) p.shots = [{ src: p.thumb, alt: pair(p.name) }];
  }));

  return { site, projects };
}

/* ---------------- image resize ---------------- */
function readImage(file, maxEdge, maxBytes) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let w = img.naturalWidth, h = img.naturalHeight;
      const scale = Math.min(1, maxEdge / Math.max(w, h));
      w = Math.max(1, Math.round(w * scale)); h = Math.max(1, Math.round(h * scale));
      let c = document.createElement('canvas');
      c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      const type = 'image/webp';
      let q = 0.84;
      let out = c.toDataURL(type, q);
      let guard = 0;
      while (out.length * 0.75 > maxBytes && guard < 12) {
        guard++;
        if (guard % 3 === 0) {
          const c2 = document.createElement('canvas');
          c2.width = Math.max(1, Math.round(c.width * 0.82));
          c2.height = Math.max(1, Math.round(c.height * 0.82));
          c2.getContext('2d').drawImage(c, 0, 0, c2.width, c2.height);
          c = c2;
        }
        q = Math.max(0.42, q - 0.07);
        out = c.toDataURL(type, q);
      }
      resolve(out);
    };
    img.onerror = () => reject(new Error('الصورة مش مقروءة'));
    img.src = url;
  });
}

/* ---------------- render: shell ---------------- */
function renderLogin(err) {
  root.innerHTML = `
  <div class="wrap login"><div class="box">
    <h1>لوحة التحكم</h1>
    <p>سجّل دخول بحساب جوجل بتاعك (${esc(OWNER)}) عشان تعدّل محتوى الموقع.</p>
    <button class="btn-p" id="login">الدخول بحساب جوجل</button>
    ${err ? `<p class="err">${esc(err)}</p>` : ''}
  </div></div>`;
  document.getElementById('login').addEventListener('click', doLogin);
}

async function doLogin() {
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    /* الجلسة تفضل محفوظة بعد قفل المتصفح أو فتح الموقع تاني */
    await setPersistence(auth, browserLocalPersistence);
    await signInWithPopup(auth, provider);
  } catch (e) {
    renderLogin(e && e.code === 'auth/popup-blocked' ? 'المتصفح منع النافذة — جرّب تاني.' : 'مش عارف أدخّلك: ' + (e.message || e.code || ''));
  }
}

function fld(path, label, opts = {}) {
  const v = getPath(S, path);
  const val = v == null ? '' : v;
  if (opts.area) {
    return `<label class="fld ${opts.wide ? 'wide' : ''}"><span>${esc(label)}</span>
      <textarea data-path="${path}" rows="${opts.rows || 3}" ${opts.dir ? `dir="${opts.dir}"` : ''}>${esc(val)}</textarea></label>`;
  }
  if (opts.select) {
    return `<label class="fld ${opts.wide ? 'wide' : ''}"><span>${esc(label)}</span>
      <select data-path="${path}">${opts.select.map(o => `<option value="${o}" ${o === val ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`;
  }
  return `<label class="fld ${opts.wide ? 'wide' : ''}"><span>${esc(label)}</span>
    <input data-path="${path}" value="${esc(val)}" ${opts.dir ? `dir="${opts.dir}"` : ''} ${opts.type ? `type="${opts.type}"` : ''}></label>`;
}

function listRow(listPath, i, inner, extra = '') {
  return `<div class="list-item">
    <div class="row">
      <span class="tag">#${i + 1}</span>
      <button class="btn-sm btn-g" data-list="${listPath}" data-op="up" data-i="${i}">↑</button>
      <button class="btn-sm btn-g" data-list="${listPath}" data-op="down" data-i="${i}">↓</button>
      <button class="btn-sm btn-danger" data-list="${listPath}" data-op="del" data-i="${i}">حذف</button>
      ${extra}
    </div>
    ${inner}
  </div>`;
}

function sections() {
  const s = S.site;
  let h = '';

  h += `<h2 class="sec">الاسم والبيانات الأساسية</h2><div class="card"><div class="grid">
    ${fld('site.site.name.ar', 'الاسم (عربي)')}
    ${fld('site.site.name.en', 'Name (English)', { dir: 'ltr' })}
    ${fld('site.site.role.ar', 'التخصص (عربي)')}
    ${fld('site.site.role.en', 'Role (English)', { dir: 'ltr' })}
    ${fld('site.site.email', 'الإيميل', { dir: 'ltr' })}
    ${fld('site.site.phone', 'الموبايل', { dir: 'ltr' })}
    ${fld('site.site.whatsapp', 'رابط واتساب', { dir: 'ltr' })}
    ${fld('site.site.telegram', 'رابط تليجرام', { dir: 'ltr' })}
    ${fld('site.site.linkedin', 'رابط لينكد أن', { dir: 'ltr' })}
    ${fld('site.site.facebook', 'رابط فيسبوك', { dir: 'ltr' })}
    ${fld('site.site.instagram', 'رابط إنستجرام', { dir: 'ltr' })}
    ${fld('site.site.threads', 'رابط ثريد', { dir: 'ltr' })}
    ${fld('site.site.x', 'رابط إكس (تويتر)', { dir: 'ltr' })}
  </div></div>`;

  h += `<h2 class="sec">الصفحة الرئيسية — أول حاجة الزائر بيشوفها</h2><div class="card"><div class="grid">
    ${fld('site.hero.kicker.ar', 'سطر الترحيب (عربي)')}
    ${fld('site.hero.kicker.en', 'Kicker (English)', { dir: 'ltr' })}
    ${fld('site.hero.title.ar', 'العنوان الكبير (عربي)', { area: true, rows: 2 })}
    ${fld('site.hero.title.en', 'Headline (English)', { area: true, rows: 2, dir: 'ltr' })}
    ${fld('site.hero.line.ar', 'السطر التعريفي (عربي)', { area: true, rows: 2 })}
    ${fld('site.hero.line.en', 'Intro line (English)', { area: true, rows: 2, dir: 'ltr' })}
    ${fld('site.hero.badge.ar', 'الشارة (عربي)')}
    ${fld('site.hero.badge.en', 'Badge (English)', { dir: 'ltr' })}
    ${fld('site.hero.photo', 'مسار الصورة الشخصية', { dir: 'ltr', wide: true })}
  </div>
  <p class="hint">الصورة الشخصية: مسار زي <span dir="ltr">/img/portrait.webp</span> أو رابط صورة كامل.</p>
  </div>`;

  h += `<h2 class="sec">نبذة عني</h2><div class="card"><div class="grid">
    ${fld('site.bio.title.ar', 'عنوان الصفحة (عربي)')}
    ${fld('site.bio.title.en', 'Page title (English)', { dir: 'ltr' })}
    ${fld('site.bio.lead.ar', 'المقدمة (عربي)', { area: true, rows: 3, wide: true })}
    ${fld('site.bio.lead.en', 'Lead (English)', { area: true, rows: 3, wide: true, dir: 'ltr' })}
  </div>
  <div style="margin-top:14px">
    <div class="row" style="margin-bottom:10px"><strong>الفقرات</strong>
      <button class="btn-sm" data-list="site.bio.paragraphs" data-op="add" data-tpl="pair" style="margin-inline-start:auto">+ فقرة</button></div>
    ${(s.bio.paragraphs || []).map((p, i) => listRow('site.bio.paragraphs', i, `<div class="grid">
      ${fld('site.bio.paragraphs.' + i + '.ar', 'عربي', { area: true, rows: 2 })}
      ${fld('site.bio.paragraphs.' + i + '.en', 'English', { area: true, rows: 2, dir: 'ltr' })}
    </div>`)).join('')}
  </div></div>`;

  h += `<h2 class="sec">قسم "عني" في الرئيسية + اللي بشتغل فيه</h2><div class="card"><div class="grid">
    ${fld('site.about.label.ar', 'التسمية (عربي)')}
    ${fld('site.about.label.en', 'Label (English)', { dir: 'ltr' })}
    ${fld('site.about.heading.ar', 'العنوان (عربي)')}
    ${fld('site.about.heading.en', 'Heading (English)', { dir: 'ltr' })}
    ${fld('site.about.skillsLabel.ar', 'عنوان المهارات (عربي)')}
    ${fld('site.about.skillsLabel.en', 'Skills label (English)', { dir: 'ltr' })}
  </div>
  <div style="margin-top:14px">
    <div class="row" style="margin-bottom:10px"><strong>المهارات</strong>
      <button class="btn-sm" data-list="site.skills" data-op="add" data-tpl="skill" style="margin-inline-start:auto">+ مهارة</button></div>
    ${(s.skills || []).map((k, i) => listRow('site.skills', i, `<div class="grid">
      ${fld('site.skills.' + i + '.name.ar', 'عربي')}
      ${fld('site.skills.' + i + '.name.en', 'English', { dir: 'ltr' })}
      ${fld('site.skills.' + i + '.icon', 'الأيقونة', { select: ICONS })}
    </div>`)).join('')}
  </div></div>`;

  h += `<h2 class="sec">الخدمات</h2><div class="card"><div class="grid">
    ${fld('site.services.label.ar', 'التسمية (عربي)')}
    ${fld('site.services.label.en', 'Label (English)', { dir: 'ltr' })}
    ${fld('site.services.heading.ar', 'العنوان (عربي)')}
    ${fld('site.services.heading.en', 'Heading (English)', { dir: 'ltr' })}
    ${fld('site.services.sub.ar', 'السطر التوضيحي (عربي)', { area: true, rows: 2, wide: true })}
    ${fld('site.services.sub.en', 'Sub (English)', { area: true, rows: 2, wide: true, dir: 'ltr' })}
  </div>
  <div style="margin-top:14px">
    <div class="row" style="margin-bottom:10px"><strong>الخدمات</strong>
      <button class="btn-sm" data-list="site.services.items" data-op="add" data-tpl="svc" style="margin-inline-start:auto">+ خدمة</button></div>
    ${(s.services.items || []).map((it, i) => listRow('site.services.items', i, `<div class="grid">
      ${fld('site.services.items.' + i + '.name.ar', 'الاسم (عربي)')}
      ${fld('site.services.items.' + i + '.name.en', 'Name (English)', { dir: 'ltr' })}
      ${fld('site.services.items.' + i + '.desc.ar', 'الوصف (عربي)', { area: true, rows: 2 })}
      ${fld('site.services.items.' + i + '.desc.en', 'Description (English)', { area: true, rows: 2, dir: 'ltr' })}
      ${fld('site.services.items.' + i + '.icon', 'الأيقونة', { select: ICONS })}
    </div>`)).join('')}
  </div></div>`;

  h += `<h2 class="sec">الأرقام</h2><div class="card">
    <div class="row" style="margin-bottom:10px"><strong>${esc(s.stats.label.ar || '')}</strong>
      <button class="btn-sm" data-list="site.stats.items" data-op="add" data-tpl="stat" style="margin-inline-start:auto">+ رقم</button></div>
    <p class="hint">أرقام حقيقية بس — من غير مبالغة.</p>
    ${(s.stats.items || []).map((it, i) => listRow('site.stats.items', i, `<div class="grid">
      ${fld('site.stats.items.' + i + '.value', 'الرقم', { dir: 'ltr' })}
      ${fld('site.stats.items.' + i + '.label.ar', 'الوصف (عربي)')}
      ${fld('site.stats.items.' + i + '.label.en', 'Label (English)', { dir: 'ltr' })}
    </div>`)).join('')}
  </div>`;

  h += `<h2 class="sec">قسم الأعمال والتواصل</h2><div class="card"><div class="grid">
    ${fld('site.works.label.ar', 'تسمية الأعمال (عربي)')}
    ${fld('site.works.label.en', 'Works label (English)', { dir: 'ltr' })}
    ${fld('site.works.heading.ar', 'عنوان الأعمال (عربي)')}
    ${fld('site.works.heading.en', 'Works heading (English)', { dir: 'ltr' })}
    ${fld('site.works.sub.ar', 'وصف الأعمال (عربي)', { area: true, rows: 2, wide: true })}
    ${fld('site.works.sub.en', 'Works sub (English)', { area: true, rows: 2, wide: true, dir: 'ltr' })}
    ${fld('site.contact.heading.ar', 'عنوان التواصل (عربي)')}
    ${fld('site.contact.heading.en', 'Contact heading (English)', { dir: 'ltr' })}
    ${fld('site.contact.line.ar', 'سطر التواصل (عربي)', { area: true, rows: 2, wide: true })}
    ${fld('site.contact.line.en', 'Contact line (English)', { area: true, rows: 2, wide: true, dir: 'ltr' })}
  </div></div>`;

  h += articlesSection();
  h += cvSection();
  h += projectsSection();
  return h;
}

function articlesSection() {
  const a = S.site.articles || { items: [] };
  let h = `<h2 class="sec">المقالات — منشورات لينكد إن</h2><div class="card"><div class="grid">
    ${fld('site.articles.heading.ar', 'عنوان الصفحة (عربي)')}
    ${fld('site.articles.heading.en', 'Page heading (English)', { dir: 'ltr' })}
    ${fld('site.articles.sub.ar', 'الوصف (عربي)', { area: true, rows: 2, wide: true })}
    ${fld('site.articles.sub.en', 'Sub (English)', { area: true, rows: 2, wide: true, dir: 'ltr' })}
    ${fld('site.articles.note.ar', 'ملاحظة تحت العنوان (عربي)', { area: true, rows: 2, wide: true })}
    ${fld('site.articles.note.en', 'Note (English)', { area: true, rows: 2, wide: true, dir: 'ltr' })}
  </div>
  <div style="margin-top:16px">
    <div class="row" style="margin-bottom:10px"><strong>المنشورات (${(a.items || []).length})</strong>
      <button class="btn-sm" data-list="site.articles.items" data-op="add" data-tpl="article" style="margin-inline-start:auto">+ منشور</button></div>
    <p class="hint">الصق نص المنشور زي ما هو. التاريخ بصيغة 2026-09-29. الرابط هو لينك البوست على لينكد إن.</p>
    ${(a.items || []).map((x, i) => listRow('site.articles.items', i, `<div class="grid">
      ${fld('site.articles.items.' + i + '.title', 'العنوان / أول سطر', { area: true, rows: 2, wide: true })}
      ${fld('site.articles.items.' + i + '.date', 'التاريخ', { dir: 'ltr' })}
      ${fld('site.articles.items.' + i + '.url', 'لينك البوست', { dir: 'ltr' })}
      ${fld('site.articles.items.' + i + '.body', 'نص المنشور', { area: true, rows: 8, wide: true })}
    </div>`, `<span class="tag" dir="ltr">${esc(x.date || '')}</span>`)).join('')}
  </div>
  </div>`;
  return h;
}

function cvSection() {
  const b = S.site.bio;
  let h = `<h2 class="sec">الخبرة والتعليم والمهارات</h2><div class="card"><div class="grid">
    ${fld('site.bio.experienceLabel.ar', 'عنوان الخبرة (عربي)')}
    ${fld('site.bio.experienceLabel.en', 'Experience label (English)', { dir: 'ltr' })}
    ${fld('site.bio.educationLabel.ar', 'عنوان التعليم (عربي)')}
    ${fld('site.bio.educationLabel.en', 'Education label (English)', { dir: 'ltr' })}
    ${fld('site.bio.skillsLabel.ar', 'عنوان المهارات (عربي)')}
    ${fld('site.bio.skillsLabel.en', 'Skills label (English)', { dir: 'ltr' })}
  </div>
  <div style="margin-top:16px">
    <div class="row" style="margin-bottom:10px"><strong>الخبرة</strong>
      <button class="btn-sm" data-list="site.bio.experience" data-op="add" data-tpl="xp" style="margin-inline-start:auto">+ خبرة</button></div>
    ${(b.experience || []).map((x, i) => listRow('site.bio.experience', i, `<div class="grid">
      ${fld('site.bio.experience.' + i + '.role.ar', 'المسمى (عربي)')}
      ${fld('site.bio.experience.' + i + '.role.en', 'Role (English)', { dir: 'ltr' })}
      ${fld('site.bio.experience.' + i + '.org.ar', 'الشركة (عربي)')}
      ${fld('site.bio.experience.' + i + '.org.en', 'Company (English)', { dir: 'ltr' })}
      ${fld('site.bio.experience.' + i + '.period.ar', 'الفترة (عربي)')}
      ${fld('site.bio.experience.' + i + '.period.en', 'Period (English)', { dir: 'ltr' })}
      ${fld('site.bio.experience.' + i + '.note.ar', 'سطر إضافي (عربي)', { area: true, rows: 2 })}
      ${fld('site.bio.experience.' + i + '.note.en', 'Note (English)', { area: true, rows: 2, dir: 'ltr' })}
    </div>`)).join('')}
  </div>
  <div style="margin-top:16px">
    <div class="row" style="margin-bottom:10px"><strong>التعليم</strong>
      <button class="btn-sm" data-list="site.bio.education" data-op="add" data-tpl="edu" style="margin-inline-start:auto">+ تعليم</button></div>
    ${(b.education || []).map((x, i) => listRow('site.bio.education', i, `<div class="grid">
      ${fld('site.bio.education.' + i + '.degree.ar', 'الدرجة (عربي)')}
      ${fld('site.bio.education.' + i + '.degree.en', 'Degree (English)', { dir: 'ltr' })}
      ${fld('site.bio.education.' + i + '.school.ar', 'الجامعة (عربي)')}
      ${fld('site.bio.education.' + i + '.school.en', 'School (English)', { dir: 'ltr' })}
      ${fld('site.bio.education.' + i + '.period.ar', 'الفترة (عربي)')}
      ${fld('site.bio.education.' + i + '.period.en', 'Period (English)', { dir: 'ltr' })}
    </div>`)).join('')}
  </div>
  <div style="margin-top:16px">
    <div class="row" style="margin-bottom:10px"><strong>أهم المهارات</strong>
      <button class="btn-sm" data-list="site.bio.skills.primary" data-op="add" data-tpl="pair" style="margin-inline-start:auto">+ مهارة</button></div>
    ${(b.skills && b.skills.primary || []).map((x, i) => listRow('site.bio.skills.primary', i, `<div class="grid">
      ${fld('site.bio.skills.primary.' + i + '.ar', 'عربي')}
      ${fld('site.bio.skills.primary.' + i + '.en', 'English', { dir: 'ltr' })}
    </div>`)).join('')}
  </div>
  <div style="margin-top:16px">
    <div class="row" style="margin-bottom:10px"><strong>مهارات تانية</strong>
      <button class="btn-sm" data-list="site.bio.skills.other" data-op="add" data-tpl="pair" style="margin-inline-start:auto">+ مهارة</button></div>
    ${(b.skills && b.skills.other || []).map((x, i) => listRow('site.bio.skills.other', i, `<div class="grid">
      ${fld('site.bio.skills.other.' + i + '.ar', 'عربي')}
      ${fld('site.bio.skills.other.' + i + '.en', 'English', { dir: 'ltr' })}
    </div>`)).join('')}
  </div>
  </div>`;
  return h;
}

function projectsSection() {
  const p = S.projects[active];
  let h = `<h2 class="sec">المشاريع</h2><div class="card">`;
  h += `<div class="ptabs">` +
    S.projects.map((pr, i) => `<button class="ptab ${i === active ? 'on' : ''}" data-pick="${i}">${esc(pr.name.ar || pr.name.en || pr.slug)}</button>`).join('') +
    `<button class="ptab" data-pick="new">+ مشروع جديد</button></div>`;

  if (!p) { h += `<p class="hint">مفيش مشاريع. اضغط "+ مشروع جديد".</p></div>`; return h; }

  const base = 'site.projects.' + active;
  h += `<div class="grid">
    ${fld(base + '.name.ar', 'اسم المشروع (عربي)')}
    ${fld(base + '.name.en', 'Project name (English)', { dir: 'ltr' })}
    ${fld(base + '.latin', 'الاسم بالإنجليزي الكبير (زي QUEEN SSQ TG)', { dir: 'ltr' })}
    ${fld(base + '.type.ar', 'النوع (عربي)')}
    ${fld(base + '.type.en', 'Type (English)', { dir: 'ltr' })}
    ${fld(base + '.url', 'رابط الموقع', { dir: 'ltr' })}
    ${fld(base + '.accent', 'لون المشروع (hex)', { dir: 'ltr' })}
    ${fld(base + '.slug', 'الرابط الداخلي (slug)', { dir: 'ltr' })}
    ${fld(base + '.summary.ar', 'الوصف القصير (عربي)', { area: true, rows: 3, wide: true })}
    ${fld(base + '.summary.en', 'Short summary (English)', { area: true, rows: 3, wide: true, dir: 'ltr' })}
    ${fld(base + '.idea.ar', 'الفكرة (عربي)', { area: true, rows: 3, wide: true })}
    ${fld(base + '.idea.en', 'The idea (English)', { area: true, rows: 3, wide: true, dir: 'ltr' })}
  </div>`;

  h += `<div class="grid" style="margin-top:14px">
    <div><div class="row" style="margin-bottom:8px"><strong>اللي اتعمل (عربي)</strong>
      <button class="btn-sm" data-list="${base}.built.ar" data-op="add" data-tpl="str" style="margin-inline-start:auto">+ سطر</button></div>
      ${(p.built.ar || []).map((v, i) => listRow(`${base}.built.ar`, i, fld(`${base}.built.ar.${i}`, 'سطر ' + (i + 1), { area: true, rows: 2 }))).join('')}
    </div>
    <div><div class="row" style="margin-bottom:8px"><strong>What was built (English)</strong>
      <button class="btn-sm" data-list="${base}.built.en" data-op="add" data-tpl="str" style="margin-inline-start:auto">+ line</button></div>
      ${(p.built.en || []).map((v, i) => listRow(`${base}.built.en`, i, fld(`${base}.built.en.${i}`, 'Line ' + (i + 1), { area: true, rows: 2, dir: 'ltr' }))).join('')}
    </div>
  </div>`;

  h += `<div style="margin-top:16px">
    <div class="row" style="margin-bottom:8px"><strong>صور المشروع</strong>
      <button class="btn-sm" data-img="add" style="margin-inline-start:auto">+ صورة</button></div>
    <p class="hint">الصورة بتتصغّر أوتوماتيك وتتحفظ جوه الموقع نفسه — من غير أي خدمة مدفوعة. أول صورة هي اللي بتظهر في الكروت.</p>
    <div class="imgs">${(p.shots || []).map((s, i) => `
      <div class="img-card">
        <img src="${esc(s.src)}" alt="">
        <p class="mini" dir="ltr">${esc(String(s.src).slice(0, 60))}${String(s.src).length > 60 ? '…' : ''}</p>
        <div class="acts">
          <button class="btn-sm" data-img="pick" data-i="${i}">استبدال</button>
          <button class="btn-sm btn-g" data-img="url" data-i="${i}">رابط</button>
          <button class="btn-sm btn-danger" data-img="del" data-i="${i}">حذف</button>
        </div>
      </div>`).join('')}
    </div>
    <input type="file" class="file-in" id="file-in" accept="image/*">
  </div>`;

  h += `<div class="row" style="margin-top:18px">
    <button class="btn-danger btn-sm" data-proj="del">حذف المشروع</button>
    <button class="btn-sm btn-g" data-proj="up">تحريك لفوق</button>
    <button class="btn-sm btn-g" data-proj="down">تحريك لتحت</button>
    <a class="link" href="/work/${esc(p.slug)}" target="_blank">شوف الصفحة</a>
  </div>`;

  h += `</div>`;
  return h;
}

function render() {
  if (!user) return renderLogin();
  if (!S) { root.innerHTML = `<div class="boot">بيحمّل المحتوى…</div>`; return; }
  const s = S.site;
  root.innerHTML = `
  <div class="top"><div class="wrap top-in">
    <a class="brand" href="/" target="_blank">MA<i>.</i></a>
    <span class="who">${esc(user.email)}</span>
    <span class="spacer"></span>
    <a class="link" href="${SITE_URL}" target="_blank">الموقع</a>
    <button class="btn-g btn-sm" id="logout">خروج</button>
  </div></div>
  <div class="wrap">
    <p class="hint" style="margin-top:16px">أي تعديل بتحفظه بيظهر على الموقع على طول. اللي مش هتحفظه مش بيحصل.</p>
    ${sections()}
  </div>
  <div class="savebar"><div class="wrap in">
    <button class="btn-p" id="save" ${saving ? 'disabled' : ''}>${saving ? 'بيحفظ…' : 'حفظ التغييرات'}</button>
    <a class="link" href="${SITE_URL}" target="_blank">معاينة الموقع</a>
    <span class="msg ${notice ? notice.kind : ''}" id="msg">${notice ? esc(notice.text) : ''}</span>
  </div></div>
  ${notice && notice.kind === 'ok' ? `<div class="toast"><div>${esc(notice.text)}</div></div>` : ''}`;

  document.getElementById('logout').addEventListener('click', () => signOut(auth));
  document.getElementById('save').addEventListener('click', save);
}

function markDirty() {
  dirty = true;
  const m = document.getElementById('msg');
  if (m) { m.className = 'msg'; m.textContent = 'فيه تعديلات مش محفوظة'; }
}

/* ---------------- events ---------------- */
root.addEventListener('input', (e) => {
  const p = e.target.getAttribute && e.target.getAttribute('data-path');
  if (!p || !S) return;
  setPath(S, p, e.target.value);
  markDirty();
});

root.addEventListener('click', async (e) => {
  const t = e.target.closest('button, a');
  if (!t || !S) return;

  const pick = t.getAttribute('data-pick');
  if (pick !== null && pick !== undefined && pick !== '') {
    if (pick === 'new') {
      S.projects.push({
        slug: 'project-' + (S.projects.length + 1), order: S.projects.length, url: '', accent: '#2F6BF6', latin: '',
        name: { ar: '', en: '' }, type: { ar: '', en: '' }, summary: { ar: '', en: '' }, idea: { ar: '', en: '' },
        built: { ar: [], en: [] }, thumb: '', shots: []
      });
      active = S.projects.length - 1;
      markDirty();
    } else {
      active = parseInt(pick, 10) || 0;
    }
    render();
    return;
  }

  const listPath = t.getAttribute('data-list');
  if (listPath) {
    const op = t.getAttribute('data-op');
    const i = parseInt(t.getAttribute('data-i') || '0', 10);
    const arr = getPath(S, listPath);
    if (!Array.isArray(arr)) return;
    if (op === 'add') {
      const tpl = t.getAttribute('data-tpl') || 'str';
      arr.push(clone(TPL[tpl]));
    } else if (op === 'del') {
      arr.splice(i, 1);
    } else if (op === 'up' && i > 0) {
      const x = arr.splice(i, 1)[0]; arr.splice(i - 1, 0, x);
    } else if (op === 'down' && i < arr.length - 1) {
      const x = arr.splice(i, 1)[0]; arr.splice(i + 1, 0, x);
    }
    markDirty();
    const y = window.scrollY; render(); window.scrollTo(0, y);
    return;
  }

  const proj = t.getAttribute('data-proj');
  if (proj) {
    const p = S.projects[active];
    if (!p) return;
    if (proj === 'del') {
      if (!confirm('تحذف المشروع "' + (p.name.ar || p.slug) + '"؟')) return;
      S.projects.splice(active, 1);
      active = Math.max(0, active - 1);
    } else if (proj === 'up' && active > 0) {
      const x = S.projects.splice(active, 1)[0]; S.projects.splice(active - 1, 0, x); active--;
    } else if (proj === 'down' && active < S.projects.length - 1) {
      const x = S.projects.splice(active, 1)[0]; S.projects.splice(active + 1, 0, x); active++;
    }
    markDirty();
    const y = window.scrollY; render(); window.scrollTo(0, y);
    return;
  }

  const img = t.getAttribute('data-img');
  if (img) {
    const p = S.projects[active];
    if (!p) return;
    if (img === 'add' || img === 'pick') {
      const fi = document.getElementById('file-in');
      fi.onchange = async () => {
        const f = fi.files && fi.files[0];
        fi.value = '';
        if (!f) return;
        try {
          const dataUrl = await readImage(f, 1100, 120000);
          if (img === 'add') p.shots.push({ src: dataUrl, alt: clone(p.name) });
          else p.shots[parseInt(t.getAttribute('data-i'), 10)].src = dataUrl;
          if (!p.thumb) p.thumb = p.shots[0].src;
          markDirty();
          const y = window.scrollY; render(); window.scrollTo(0, y);
        } catch (err) { alert('الصورة مش مقروءة: ' + err.message); }
      };
      fi.click();
      return;
    }
    if (img === 'url') {
      const u = prompt('حط رابط الصورة (بيبدأ بـ https:// أو /img/...):', '');
      if (!u) return;
      p.shots[parseInt(t.getAttribute('data-i'), 10)].src = u.trim();
      if (!p.thumb) p.thumb = p.shots[0].src;
      markDirty();
      const y = window.scrollY; render(); window.scrollTo(0, y);
      return;
    }
    if (img === 'del') {
      p.shots.splice(parseInt(t.getAttribute('data-i'), 10), 1);
      p.thumb = p.shots.length ? p.shots[0].src : '';
      markDirty();
      const y = window.scrollY; render(); window.scrollTo(0, y);
      return;
    }
  }
});

window.addEventListener('beforeunload', (e) => {
  if (!dirty) return;
  e.preventDefault();
  e.returnValue = '';
});

/* ---------------- save ---------------- */
function cleanSite(site) {
  const out = clone(site);
  const strip = (o) => {
    if (Array.isArray(o)) return o.map(strip);
    if (o && typeof o === 'object') {
      const r = {};
      Object.keys(o).forEach(k => {
        if (k === '__id') return;
        const v = o[k];
        if (v === undefined) return;
        r[k] = (typeof v === 'string') ? v : strip(v);
      });
      return r;
    }
    return o;
  };
  return strip(out);
}

function slugify(s) {
  return String(s || '').toLowerCase().trim().replace(/[^a-z0-9\u0600-\u06FF]+/g, '-').replace(/^-+|-+$/g, '');
}

async function save() {
  if (saving) return;
  const problems = [];
  S.projects.forEach((p, i) => {
    if (!p.slug) p.slug = slugify(p.latin || p.name.en || p.name.ar) || ('project-' + (i + 1));
    if (!p.name.ar && !p.name.en) problems.push('المشروع #' + (i + 1) + ' من غير اسم');
    if (!p.url) problems.push('المشروع "' + (p.name.ar || p.slug) + '" من غير رابط');
    if (!/^https?:\/\//.test(p.url) && p.url) p.url = 'https://' + p.url.replace(/^\/+/, '');
  });
  if (S.site.articles && Array.isArray(S.site.articles.items)) {
    S.site.articles.items.forEach((a, i) => {
      if (!a.id) {
        const m = String(a.url || '').match(/activity-(\d+)/);
        a.id = m ? m[1] : ('a' + Date.now() + i);
      }
      if (!a.date) a.date = '';
    });
  }
  const seen = {};
  S.projects.forEach(p => {
    if (seen[p.slug]) p.slug = p.slug + '-2';
    seen[p.slug] = true;
  });
  if (problems.length) { notice = { kind: 'bad', text: problems[0] }; render(); return; }

  saving = true;
  notice = { kind: '', text: 'بيحفظ…' };
  render();
  try {
    await setDoc(doc(db, 'site', 'main'), cleanSite(S.site));
    const existing = await getDocs(collection(db, 'projects'));
    for (let i = 0; i < S.projects.length; i++) {
      const p = S.projects[i];
      await setDoc(doc(db, 'projects', p.slug), {
        order: i,
        slug: p.slug,
        url: p.url,
        accent: p.accent || '#2F6BF6',
        latin: p.latin || '',
        name: cleanSite(p.name),
        type: cleanSite(p.type),
        summary: cleanSite(p.summary),
        idea: cleanSite(p.idea),
        built: cleanSite(p.built),
        thumb: p.shots && p.shots.length ? p.shots[0].src : (p.thumb || ''),
        shotCount: (p.shots || []).length
      });
      await setDoc(doc(db, 'media', p.slug), {
        shots: (p.shots || []).map(s => ({ src: s.src, alt: cleanSite(s.alt || p.name) }))
      });
    }
    const keep = new Set(S.projects.map(p => p.slug));
    const dead = [];
    existing.forEach(d => { if (!keep.has(d.id)) dead.push(d.id); });
    for (const id of dead) {
      await deleteDoc(doc(db, 'projects', id)).catch(() => {});
      await deleteDoc(doc(db, 'media', id)).catch(() => {});
    }
    dirty = false;
    notice = { kind: 'ok', text: 'اتحفظ — التعديلات ظاهرة على الموقع دلوقتي' };
    saving = false;
    render();
    window.scrollTo(0, window.scrollY);
  } catch (e) {
    saving = false;
    notice = { kind: 'bad', text: 'مقدرتش أحفظ: ' + (e.message || e.code || '') };
    render();
  }
}

/* ---------------- boot ---------------- */
setPersistence(auth, browserLocalPersistence).catch(() => {});

onAuthStateChanged(auth, async (u) => {
  if (u && String(u.email || '').toLowerCase() !== OWNER) {
    await signOut(auth);
    renderLogin('الحساب ده (' + u.email + ') مش صاحب الموقع. ادخل بحساب ' + OWNER);
    return;
  }
  user = u;
  if (!u) { renderLogin(); return; }
  render();
  try {
    S = await loadState();
    render();
  } catch (e) {
    S = { site: seedSite(), projects: seedProjects() };
    notice = { kind: 'bad', text: 'مقدرتش أقرا المحتوى المحفوظ — بيتحمّل من النسخة الأصلية.' };
    render();
  }
});

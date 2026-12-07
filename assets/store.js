/* ============================================================
   Live content loader
   Reads the site content + projects from the site database
   (Firestore, free Spark plan) and hands it to app.js.
   If anything fails, app.js keeps the seed content in data.js.
   ============================================================ */
(function () {
  'use strict';

  var PROJECT = 'alkassas-portfolio-17ed0';
  var KEY = 'AIzaSyA9HObm0X5sVgTX26yNIBpOCaI2ZubCkWE';
  var BASE = 'https://firestore.googleapis.com/v1/projects/' + PROJECT +
    '/databases/(default)/documents/';
  var CACHE_KEY = 'pf-content-v1';
  var CACHE_TTL = 6 * 60 * 60 * 1000;

  /* ---- Firestore value -> plain JS ---- */
  function dec(v) {
    if (!v) return null;
    if (v.stringValue !== undefined) return v.stringValue;
    if (v.integerValue !== undefined) return parseInt(v.integerValue, 10);
    if (v.doubleValue !== undefined) return v.doubleValue;
    if (v.booleanValue !== undefined) return v.booleanValue;
    if (v.nullValue !== undefined) return null;
    if (v.timestampValue !== undefined) return v.timestampValue;
    if (v.arrayValue !== undefined) {
      var a = (v.arrayValue.values || []);
      return a.map(dec);
    }
    if (v.mapValue !== undefined) {
      var o = {};
      var f = v.mapValue.fields || {};
      for (var k in f) if (Object.prototype.hasOwnProperty.call(f, k)) o[k] = dec(f[k]);
      return o;
    }
    return null;
  }
  function decDoc(d) {
    if (!d || !d.fields) return null;
    var o = {};
    for (var k in d.fields) if (Object.prototype.hasOwnProperty.call(d.fields, k)) o[k] = dec(d.fields[k]);
    if (d.name) o.__id = String(d.name).split('/').pop();
    return o;
  }
  function jget(url) {
    return fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }
  function getDoc(path) {
    return jget(BASE + path + '?key=' + KEY).then(decDoc);
  }
  function listDocs(col) {
    return jget(BASE + col + '?key=' + KEY + '&pageSize=100').then(function (j) {
      return (j.documents || []).map(decDoc).filter(Boolean);
    });
  }

  /* ---- shape the projects the way app.js expects ---- */
  function normalise(p) {
    var shots = (p.shots || []).filter(function (s) { return s && s.src; });
    var thumb = p.thumb || (shots[0] && shots[0].src) || '';
    var out = {
      slug: p.slug || p.__id,
      url: p.url || '',
      accent: p.accent || '#2F6BF6',
      latin: p.latin || '',
      name: p.name || { ar: '', en: '' },
      type: p.type || { ar: '', en: '' },
      summary: p.summary || { ar: '', en: '' },
      idea: p.idea || { ar: '', en: '' },
      built: p.built || { ar: [], en: [] },
      thumb: thumb,
      shotCount: typeof p.shotCount === 'number' ? p.shotCount : (shots.length || (thumb ? 1 : 0)),
      shots: [{ src: thumb, alt: p.name || { ar: '', en: '' } }]
    };
    if (typeof p.order === 'number') out.order = p.order;
    return out;
  }

  function load() {
    return Promise.all([
      getDoc('site/main').catch(function () { return null; }),
      listDocs('projects').catch(function () { return []; })
    ]).then(function (res) {
      var site = res[0];
      var projects = res[1] || [];
      if (!site && !projects.length) return null;
      projects.sort(function (a, b) {
        var ao = typeof a.order === 'number' ? a.order : 999;
        var bo = typeof b.order === 'number' ? b.order : 999;
        return ao - bo;
      });
      var data = { site: site || null, projects: projects.map(normalise) };
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), d: data })); } catch (e) {}
      return data;
    });
  }

  function cached() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || !o.d || !o.t) return null;
      if (Date.now() - o.t > CACHE_TTL) return null;
      return o.d;
    } catch (e) { return null; }
  }

  function media(slug) {
    return getDoc('media/' + slug).then(function (d) {
      var shots = (d && d.shots) || [];
      return shots.filter(function (s) { return s && s.src; });
    }).catch(function () { return []; });
  }

  window.PFStore = { load: load, cached: cached, media: media, decode: decDoc };
})();

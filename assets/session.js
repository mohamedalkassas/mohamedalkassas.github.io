/* ============================================================
   لوحة التحكم — لينك/أيقونة لصاحب الموقع بس
   بيتحمّل بعد ما الصفحة تخلص تحميل، عشان ميبطّأش الموقع.
   لو مش مسجل دخول بحساب صاحب الموقع: مفيش أي حاجة بتتحط في الصفحة.
   ============================================================ */
(function () {
  'use strict';
  var OWNER = 'mohamedalkassas74@gmail.com';
  var CONFIG = {
    apiKey: 'AIzaSyA9HObm0X5sVgTX26yNIBpOCaI2ZubCkWE',
    authDomain: 'alkassas-portfolio-17ed0.firebaseapp.com',
    projectId: 'alkassas-portfolio-17ed0',
    storageBucket: 'alkassas-portfolio-17ed0.firebasestorage.app',
    messagingSenderId: '530494015115',
    appId: '1:530494015115:web:8156d8115b7154609b768e'
  };

  function sync(on) {
    if (typeof window.__pfOwnerSync === 'function') window.__pfOwnerSync(on);
    else window.__pfOwner = on;
  }

  function check() {
    Promise.all([
      import('https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js')
    ]).then(function (mods) {
      var appMod = mods[0], authMod = mods[1];
      var app = appMod.initializeApp(CONFIG);
      var auth = authMod.getAuth(app);
      authMod.setPersistence(auth, authMod.browserLocalPersistence).catch(function () {});
      authMod.onAuthStateChanged(auth, function (u) {
        sync(!!u && String(u.email || '').toLowerCase() === OWNER);
      }, function () { sync(false); });
    }).catch(function () { sync(false); });
  }

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(check, { timeout: 2000 });
  } else {
    setTimeout(check, 900);
  }
})();

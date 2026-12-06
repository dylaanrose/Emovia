(function () {
  'use strict';

  // ── Prise de rendez-vous et e-mail : à remplir ici, une fois pour tout le site ──
  // Tant que c'est vide, les boutons [data-reservation] mènent à la section #contact.
  var RESERVATION = '';
  var EMAIL = '';
  if (RESERVATION) document.querySelectorAll('[data-reservation]').forEach(function (a) {
    a.href = RESERVATION; a.target = '_blank'; a.rel = 'noopener';
  });
  if (EMAIL) document.querySelectorAll('[data-email]').forEach(function (el) {
    el.outerHTML = '<a href="mailto:' + EMAIL + '" style="font:400 16px/1.4 \'Funnel Sans\',sans-serif;color:inherit">' + EMAIL + '</a>';
  });

  // ── Hover via data-hover="prop:val;prop:val" ──────────────────────────────
  document.querySelectorAll('[data-hover]').forEach(function (el) {
    var raw = el.getAttribute('data-hover');
    if (!raw) return;
    var decls = raw.split(';').filter(Boolean).map(function (d) {
      var i = d.indexOf(':');
      return { prop: d.slice(0, i).trim(), val: d.slice(i + 1).trim() };
    });
    var saved = {};

    el.addEventListener('mouseenter', function () {
      decls.forEach(function (d) {
        if (d.prop.startsWith('--')) {
          saved[d.prop] = el.style.getPropertyValue(d.prop);
          el.style.setProperty(d.prop, d.val);
        } else {
          var k = camel(d.prop);
          saved[k] = el.style[k];
          el.style[k] = d.val;
        }
      });
    });

    el.addEventListener('mouseleave', function () {
      decls.forEach(function (d) {
        if (d.prop.startsWith('--')) {
          var orig = saved[d.prop];
          if (orig) el.style.setProperty(d.prop, orig);
          else el.style.removeProperty(d.prop);
        } else {
          var k = camel(d.prop);
          el.style[k] = saved[k] !== undefined ? saved[k] : '';
        }
      });
    });
  });

  function camel(s) {
    return s.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); });
  }

  // ── Navigation ────────────────────────────────────────────────────────────
  var menuBtn    = document.getElementById('menu-btn');
  var menuLabel  = document.getElementById('menu-label');
  var mobileMenu = document.getElementById('nav-mobile-menu');
  var svcWrap    = document.getElementById('nav-services-wrap');
  var svcMenu    = document.getElementById('nav-services-menu');

  // Services dropdown (desktop hover)
  if (svcWrap && svcMenu) {
    svcWrap.addEventListener('mouseenter', function () { svcMenu.hidden = false; });
    svcWrap.addEventListener('mouseleave', function () { svcMenu.hidden = true; });
  }

  // Mobile menu toggle
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      var next = !open;
      menuBtn.setAttribute('aria-expanded', String(next));
      if (menuLabel) menuLabel.textContent = next ? 'Fermer' : 'Menu';
      mobileMenu.hidden = !next;
    });

    // Fermer le menu sur clic d'un lien
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileMenu.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
        if (menuLabel) menuLabel.textContent = 'Menu';
      });
    });
  }

  // ── Carrousel des réalisations (accueil) : flèches, puces, clavier, glissé ──
  var rea = document.querySelector('.rea');
  if (rea) {
    var textes = rea.querySelectorAll('.rea-texte');
    var images = rea.querySelectorAll('.rea-image');
    var puces = rea.querySelectorAll('.rea-puce');
    var courant = 0;
    var montrer = function (n) {
      courant = (n + textes.length) % textes.length;
      [textes, images].forEach(function (liste) {
        liste.forEach(function (el, i) { el.toggleAttribute('data-actif', i === courant); });
      });
      textes.forEach(function (el, i) { el.setAttribute('aria-hidden', String(i !== courant)); });
      puces.forEach(function (b, i) { if (i === courant) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    };
    rea.querySelector('.rea-prec').addEventListener('click', function () { montrer(courant - 1); });
    rea.querySelector('.rea-suiv').addEventListener('click', function () { montrer(courant + 1); });
    puces.forEach(function (b, i) { b.addEventListener('click', function () { montrer(i); }); });
    rea.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') montrer(courant - 1);
      if (e.key === 'ArrowRight') montrer(courant + 1);
    });
    var depart = null;
    var zone = rea.querySelector('.rea-images');
    zone.addEventListener('pointerdown', function (e) { depart = e.clientX; });
    zone.addEventListener('pointerup', function (e) {
      if (depart !== null && Math.abs(e.clientX - depart) > 40) montrer(courant + (e.clientX < depart ? 1 : -1));
      depart = null;
    });
  }
})();

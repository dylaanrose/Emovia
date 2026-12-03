(function () {
  'use strict';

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
})();

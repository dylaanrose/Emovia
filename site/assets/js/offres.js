/* Affiche les offres de assets/data/offres.js : onglets, cartes,
   et les prix cités dans le texte ([data-prix], [data-series] facultatif). À charger avant main.js (survols data-hover).
   La page choisit ses séries : <div id="offres-onglets" data-series="vitrine tunnel">. */
(function () {
  'use strict';
  var D = window.EMOVIA_OFFRES;
  if (!D) return;

  // 298.333… -> « 298,33 » ; 1500 -> « 1 500 »
  function nombre(n) {
    var p = (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0).split('.');
    return p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + (p[1] ? ',' + p[1] : '');
  }
  var euros = function (n) { return nombre(n) + '\u00a0€\u00a0HT'; };
  var eurosSeuls = function (n) { return nombre(n) + '\u00a0€'; };

  var onglets = document.getElementById('offres-onglets');
  var series = ((onglets && onglets.getAttribute('data-series')) || '').split(' ').filter(Boolean);

  // Plus petit prix des séries données.
  var minimum = function (ks) {
    return Math.min.apply(null, ks.reduce(function (a, k) {
      return a.concat(D[k].offres.map(function (o) { return o.prix; }));
    }, []));
  };
  var prix = {
    minimum: minimum(series),
    page: D.pageSupplementaire,
    maintenance: D.maintenanceParMois
  };
  Object.keys(D.combinaisons || {}).forEach(function (k) {
    var c = D.combinaisons[k];
    prix[k] = c.prix;
    prix[k + '.avant'] = c.formules.reduce(function (t, f) {
      return t + D[f[0]].offres.filter(function (o) { return o.nom === f[1]; })[0].prix;
    }, 0);
  });
  // <span data-prix="minimum" data-series="comm"> : minimum des séries citées plutôt que celles de la page.
  document.querySelectorAll('[data-prix]').forEach(function (el) {
    var s = el.getAttribute('data-series');
    el.textContent = euros(s ? minimum(s.split(' ')) : prix[el.getAttribute('data-prix')]);
  });

  var FLECHE = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var BOUTON = '<a href="#contact" data-hover="--o:68px;color:#06141B" style="display:flex;align-items:center;justify-content:space-between;gap:16px;height:56px;box-sizing:border-box;padding:0 8px 0 24px;border-radius:999px;background:#CCD0CF;color:#06141B;font:500 16px/1 \'Funnel Sans\',sans-serif;text-decoration:none;white-space:nowrap">Réserver un appel de 30&nbsp;min<span style="display:inline-flex;align-items:center;justify-content:center;width:var(--o,40px);height:40px;border-radius:999px;background:#06141B;color:#CCD0CF;transition:width 320ms cubic-bezier(.2,.8,.2,1)">' + FLECHE + '</span></a>';
  var PUCE = '<span style="flex:none;width:14px;height:8px;margin-top:7px;border-radius:999px;background:#4A5C6A"></span>';

  // « Libellé : suite » -> libellé en gras.
  var gras = function (txt) { return txt.replace(/^([^:]+?)\s*:/, '<strong style="font-weight:500;color:#CCD0CF">$1&nbsp;:</strong>'); };

  // Une carte d'offre : nom, prix, phrase, étapes (o.carte), « Idéale pour », bouton.
  // Forfaits à plusieurs biens : prix par bien, économie et pourcentage calculés face au tarif d'un bien.
  function carte(o, s) {
    var unite = s.offres.filter(function (x) { return x.biens === 1; })[0];
    var parBien = o.biens > 1 ? o.prix / o.biens : 0;
    var economie = unite && o.biens ? unite.prix * o.biens - o.prix : 0;
    var remplir = function (txt) {
      return txt.replace('{economie}', eurosSeuls(economie))
        .replace('{pourcentage}', String(Math.round(economie / (unite ? unite.prix * o.biens : 1) * 1000) / 10).replace('.', ',') + ' %');
    };
    var aPartirDe = o.aPartirDe || s.aPartirDe;
    var lignes = (o.carte || []).map(function (l) {
      var txt = typeof l === 'string' ? l : '<strong style="font-weight:500;color:#CCD0CF">' + l[0] + '</strong>&nbsp;: ' + remplir(l[1]);
      return '<li style="display:flex;gap:12px">' + PUCE + '<span>' + txt + '</span></li>';
    }).join('');
    return '<article style="display:flex;flex-direction:column;gap:24px;padding:clamp(28px,3vw,36px);border-radius:32px;background:#11212D;border:1px solid #253745">' +
      '<div style="display:flex;flex-direction:column;gap:14px">' +
        '<h3 style="margin:0;font:500 22px/1.2 Unbounded,sans-serif;letter-spacing:-.02em;color:#CCD0CF">' + o.nom + '</h3>' +
        '<p style="margin:0;font:400 15px/1 \'Funnel Sans\',sans-serif;color:#9BA8AB">' + (aPartirDe ? 'À partir de ' : '') +
          '<span style="display:block;' + (aPartirDe ? 'margin-top:10px;' : '') + 'font:500 clamp(28px,2.6vw,36px)/1 Unbounded,sans-serif;letter-spacing:-.02em;color:#CCD0CF">' + euros(o.prix) + '</span>' +
          (parBien ? '<span style="display:block;margin-top:10px">soit ' + eurosSeuls(parBien) + ' par bien</span>' : '') +
          (o.periode ? '<span style="display:block;margin-top:10px">' + o.periode + '</span>' : '') + '</p>' +
        '<p style="margin:0;font:400 17px/1.5 \'Funnel Sans\',sans-serif;color:#CCD0CF;text-wrap:pretty">' + remplir(o.accroche) + '</p>' +
      '</div>' +
      (lignes ? '<ul style="list-style:none;margin:0;padding:20px 0 0;border-top:1px solid #253745;display:flex;flex-direction:column;gap:12px;font:400 15px/1.5 \'Funnel Sans\',sans-serif;color:#9BA8AB">' + lignes + '</ul>' : '') +
      '<div style="margin-top:auto;display:flex;flex-direction:column;gap:20px;padding-top:20px;border-top:1px solid #253745">' +
        '<p style="margin:0;font:400 15px/1.5 \'Funnel Sans\',sans-serif;color:#9BA8AB"><strong style="font-weight:500;color:#CCD0CF">Idéale pour&nbsp;:</strong> ' + o.idealePour + '</p>' +
        (s.audit ? '<p style="margin:0;font:400 14px/1.4 \'Funnel Sans\',sans-serif;color:#9BA8AB">' + D.mentionAudit + '</p>' : '') +
        BOUTON +
      '</div>' +
    '</article>';
  }

  // Lignes sous les cartes (compris, note : texte ou liste de textes).
  function sousCartes(lignes) {
    return !lignes.length ? '' : '<div style="display:flex;flex-direction:column;gap:12px;max-width:880px;margin-top:32px;font:400 15px/1.6 \'Funnel Sans\',sans-serif;color:#9BA8AB">' +
      lignes.map(function (l) { return '<p style="margin:0">' + gras(l) + '</p>'; }).join('') + '</div>';
  }

  var panneaux = document.getElementById('offres-panneaux');
  if (!onglets || !panneaux) return;

  var avecOnglets = series.length > 1;
  onglets.hidden = !avecOnglets;
  onglets.innerHTML = !avecOnglets ? '' : series.map(function (k, i) {
    return '<button type="button" role="tab" class="onglet" id="onglet-' + k + '" aria-controls="panneau-' + k + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : '') + '><span class="onglet-puce"></span>' + D[k].onglet + '</button>';
  }).join('');
  panneaux.innerHTML = series.map(function (k, i) {
    return '<div' + (avecOnglets ? ' role="tabpanel" id="panneau-' + k + '" aria-labelledby="onglet-' + k + '"' + (i ? ' hidden' : '') : '') + '>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:24px">' +
        D[k].offres.map(function (o) { return carte(o, D[k]); }).join('') + '</div>' +
      sousCartes([].concat(D[k].compris || [], D[k].note || [])) + '</div>';
  }).join('');

  var conditions = document.getElementById('offres-conditions');
  if (conditions) conditions.innerHTML =
    '<p style="margin:0"><strong style="font-weight:500;color:#CCD0CF">Non compris&nbsp;:</strong> ' + D.nonCompris + '</p>' +
    '<p style="margin:0"><strong style="font-weight:500;color:#CCD0CF">Options&nbsp;:</strong> page supplémentaire ' + euros(D.pageSupplementaire) +
    ', hébergement et maintenance à partir de ' + euros(D.maintenanceParMois) + ' par mois, création ou refonte du logo sur devis.</p>';

  var tabs = onglets.querySelectorAll('[role="tab"]');
  function choisir(t) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { choisir(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length];
      choisir(n); n.focus();
    });
  });
})();

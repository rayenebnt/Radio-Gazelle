/* Calcul des horaires de prière (méthode astronomique, inspirée de PrayTimes.org)
   et date hégirienne. Aucune dépendance. */
(function (root) {
  'use strict';
  var rad = function (d) { return d * Math.PI / 180; };
  var deg = function (r) { return r * 180 / Math.PI; };
  var dsin = function (d) { return Math.sin(rad(d)); };
  var dcos = function (d) { return Math.cos(rad(d)); };
  var dtan = function (d) { return Math.tan(rad(d)); };
  var darcsin = function (x) { return deg(Math.asin(x)); };
  var darccos = function (x) { return deg(Math.acos(Math.max(-1, Math.min(1, x)))); };
  var darctan2 = function (y, x) { return deg(Math.atan2(y, x)); };
  var darccot = function (x) { return deg(Math.atan(1 / x)); };
  var fix = function (a, b) { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };
  var fixangle = function (a) { return fix(a, 360); };
  var fixhour = function (a) { return fix(a, 24); };

  function julian(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }

  function sunPosition(jd) {
    var D = jd - 2451545.0;
    var g = fixangle(357.529 + 0.98560028 * D);
    var q = fixangle(280.459 + 0.98564736 * D);
    var L = fixangle(q + 1.915 * dsin(g) + 0.020 * dsin(2 * g));
    var e = 23.439 - 0.00000036 * D;
    var RA = darctan2(dcos(e) * dsin(L), dcos(L)) / 15;
    return { decl: darcsin(dsin(e) * dsin(L)), eqt: q / 15 - fixhour(RA) };
  }

  /* Méthodes proposées dans les réglages (angles en degrés sous l'horizon). */
  var METHODS = {
    uoif:    { label: 'UOIF 12°', fajr: 12, isha: 12 },
    deg15:   { label: 'Angle 15°', fajr: 15, isha: 15 },
    mwl:     { label: 'Ligue islamique mondiale (18° / 17°)', fajr: 18, isha: 17 },
    maroc:   { label: 'Maroc (19° / 17°)', fajr: 19, isha: 17 },
    algerie: { label: 'Algérie (18° / 17°)', fajr: 18, isha: 17 },
    tunisie: { label: 'Tunisie (18° / 18°)', fajr: 18, isha: 18 },
    mosquee: { label: 'Mosquée de référence (horaires fournis)', fajr: 12, isha: 12 }
  };

  /* Marseille : latitude, longitude, fuseau (hiver = UTC+1). */
  var MARSEILLE = { lat: 43.2965, lng: 5.3698 };

  function compute(y, m, d, opts) {
    opts = opts || {};
    var lat = opts.lat != null ? opts.lat : MARSEILLE.lat;
    var lng = opts.lng != null ? opts.lng : MARSEILLE.lng;
    var tz = opts.tz != null ? opts.tz : 1;
    var method = METHODS[opts.method] || METHODS.uoif;
    var jd = julian(y, m, d) - lng / (15 * 24);

    function midDay(t) { return fixhour(12 - sunPosition(jd + t).eqt); }
    function sunAngleTime(angle, t, ccw) {
      var decl = sunPosition(jd + t).decl;
      var noon = midDay(t);
      var tt = darccos((-dsin(angle) - dsin(decl) * dsin(lat)) / (dcos(decl) * dcos(lat))) / 15;
      return noon + (ccw ? -tt : tt);
    }
    function asrTime(factor, t) {
      var decl = sunPosition(jd + t).decl;
      var angle = -darccot(factor + dtan(Math.abs(lat - decl)));
      return sunAngleTime(angle, t);
    }

    var t = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18, isha: 18 };
    for (var i = 0; i < 2; i++) {
      t = {
        fajr: sunAngleTime(method.fajr, t.fajr / 24, true),
        sunrise: sunAngleTime(0.833, t.sunrise / 24, true),
        dhuhr: midDay(t.dhuhr / 24),
        asr: asrTime(1, t.asr / 24),
        maghrib: sunAngleTime(0.833, t.maghrib / 24),
        isha: sunAngleTime(method.isha, t.isha / 24)
      };
    }
    var shift = tz - lng / 15;
    var adjust = (opts.adjust || 0) / 60;
    var out = {};
    /* Précautions usuelles : +2 min au Dhohr, +1 min au Maghrib. */
    var extra = { fajr: 0, sunrise: 0, dhuhr: 2 / 60, asr: 0, maghrib: 1 / 60, isha: 0 };
    Object.keys(t).forEach(function (k) {
      var h = t[k] + shift + extra[k] + (k === 'sunrise' ? 0 : adjust);
      out[k] = Math.round(fixhour(h) * 60); /* minutes depuis minuit */
    });
    return out;
  }

  function hhmm(min) {
    min = ((Math.round(min) % 1440) + 1440) % 1440;
    var h = Math.floor(min / 60), m = min % 60;
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
  }

  function hijri(y, m, d, lang) {
    try {
      var loc = lang === 'ar' ? 'ar-SA-u-ca-islamic-umalqura-nu-latn' : 'fr-FR-u-ca-islamic-umalqura';
      var s = new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
        .format(new Date(Date.UTC(y, m - 1, d, 12)));
      s = s.replace(/\s?AH$/, '');
      if (lang !== 'ar') {
        s = s.replace(/^(\d+) (\S)/, function (_, n, c) { return n + ' ' + c.toUpperCase(); });
      }
      return s;
    } catch (e) {
      return lang === 'ar' ? '5 رجب 1448 هـ' : '5 Rajab 1448';
    }
  }

  root.GZPrayer = { compute: compute, hhmm: hhmm, hijri: hijri, METHODS: METHODS, MARSEILLE: MARSEILLE };
})(typeof window !== 'undefined' ? window : globalThis);

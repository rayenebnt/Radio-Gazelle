/* Pages : grille, prière, communauté, podcasts, épisode, Marseille & Bled, soutenir, annonceurs, à propos, design system. */
(function (G) {
  'use strict';
  const { D, t, L, esc, nf, pad, hhmm, dur, initials, S, times, nextPrayer, PRAYERS, CH, chById, chStyle, chName, chShort,
    chTheme, liveShow, toMin, minOfDay, simDate, dateLong, hijri, showTitle, hostLine, IC, ic, WD, MO } = G;

  function pageHero(icon, eyebrow, title, lead, extra) {
    return '<section class="page-hero"><span class="pattern"></span><div class="container"><p class="eyebrow">' + ic(icon) + esc(eyebrow) + '</p>' +
      '<h1>' + title + '</h1>' + (lead ? '<p class="lead">' + lead + '</p>' : '') + (extra || '') + '</div></section>';
  }

  /* ---------- Grille des programmes ---------- */
  const HW = 150, START = 6 * 60;
  const px = (min) => (min - START) / 60 * HW;
  const TYPE_COLOR = { Info: '#1769AA', Culture: '#0F7A3D', Musique: '#D52B32', Pratique: '#1769AA', Solidarité: '#0F7A3D', Jeunesse: '#9A5B00', Débat: '#9A5B00', Rediffusion: '#5F6B64' };
  function pgDesktop() {
    const today = S.pg.day === 0, m = minOfDay();
    const T = times(S.pg.day);
    let hours = '';
    for (let h = 6; h < 24; h++) hours += '<span class="pg-hour" style="left:' + px(h * 60) + 'px;width:' + HW + 'px">' + pad(h) + ':00</span>';
    const prayers = PRAYERS.filter((p) => p.k !== 'sunrise' && T[p.k] >= START).map((p) =>
      '<span class="pg-prayer" style="left:' + px(T[p.k]) + 'px"></span><span class="pg-prayer-tag" style="left:' + px(T[p.k]) + 'px">' + ic('crescent') + p.fr + ' ' + hhmm(T[p.k]) + '</span>').join('');
    const rows = CH.map((c) => '<div class="pg-row" style="' + chStyle(c) + ';--hour-w:' + HW + 'px">' + D.SCHEDULE[c.id].map((e, i) => {
      const s = toMin(e.s), en = toMin(e.e), live = today && m >= s && m < en, past = today && m >= en;
      const dim = S.pg.type !== 'all' && e.type !== S.pg.type;
      return '<button class="pg-item' + (live ? ' is-live' : '') + (past ? ' is-past' : '') + (dim ? ' is-dim' : '') + (en - s <= 75 ? ' is-narrow' : '') + '" style="left:' + (px(s) + 3) + 'px;width:' + (px(en) - px(s) - 6) + 'px" data-action="pg-open" data-ch="' + c.id + '" data-i="' + i + '">' +
        (live ? G.badgeLive() : '') + '<time>' + e.s + ' – ' + e.e + '</time><b>' + esc(e.t) + '</b><span>' + esc(hostLine(e)) + '</span></button>';
    }).join('') + '</div>').join('');
    const now = today && m >= START ? '<span class="now-line" data-now-line data-scale="' + HW + '" style="left:' + px(m) + 'px" data-label="' + hhmm(m) + '"></span>' : '';
    return '<div class="pg" data-block="pg"><div class="pg-labels"><div class="pg-corner">' + t('Antennes') + '</div>' +
      CH.map((c) => '<div class="pg-label" style="' + chStyle(c) + '"><span class="mcard-plate">' + t('Studio') + ' ' + c.studio + '</span><b>' + esc(chName(c)) + '</b><span class="muted xs">' + esc(chTheme(c)) + '</span></div>').join('') + '</div>' +
      '<div class="pg-scroll" data-scroll-now><div class="pg-canvas" style="width:' + (px(24 * 60) + 10) + 'px"><div class="pg-hours">' + hours + '</div>' + rows + prayers + now + '</div></div></div>';
  }
  function pgMobile() {
    const c = chById(S.pg.mch), today = S.pg.day === 0, m = minOfDay(), T = times(S.pg.day);
    const list = D.SCHEDULE[c.id];
    let html = '';
    const prayerQueue = PRAYERS.filter((p) => p.k !== 'sunrise' && T[p.k] >= START).map((p) => ({ p, at: T[p.k] }));
    list.forEach((e, i) => {
      const s = toMin(e.s), en = toMin(e.e), live = today && m >= s && m < en, past = today && m >= en;
      while (prayerQueue.length && prayerQueue[0].at < s) { const q = prayerQueue.shift(); html += '<div class="pg-li-prayer">' + ic('crescent') + q.p.fr + ' · ' + hhmm(q.at) + '</div>'; }
      html += '<button class="pg-li' + (live ? ' is-live' : '') + (past ? ' is-past' : '') + '"' + (live ? ' id="pg-now"' : '') + ' style="' + chStyle(c) + '" data-action="pg-open" data-ch="' + c.id + '" data-i="' + i + '">' +
        '<time>' + e.s + '<small>' + e.e + '</small></time><span><b>' + esc(e.t) + '</b><span>' + esc(hostLine(e)) + ' · ' + esc(e.type) + '</span></span>' + (live ? G.badgeLive(true) : ic('chevronRight')) + '</button>';
    });
    prayerQueue.forEach((q) => { html += '<div class="pg-li-prayer">' + ic('crescent') + q.p.fr + ' · ' + hhmm(q.at) + '</div>'; });
    return '<div class="pg-mobile" data-block="pgm"><div class="chips" role="group" aria-label="Choisir une antenne" style="margin-bottom:14px;flex-wrap:nowrap;overflow-x:auto">' +
      CH.map((x) => '<button class="chip" style="' + chStyle(x) + '" data-action="pg-mch" data-ch="' + x.id + '" aria-pressed="' + (S.pg.mch === x.id) + '"><span class="dot"></span>' + esc(chShort(x)) + '</button>').join('') +
      '</div><div class="pg-list">' + html + '</div></div>';
  }
  function programmes() {
    const days = Array.from({ length: 7 }, (_, i) => { const d = simDate(i); return '<button class="day" data-action="pg-day" data-i="' + i + '" aria-pressed="' + (S.pg.day === i) + '"><span>' + (i === 0 ? 'auj.' : WD[d.wd].slice(0, 3) + '.') + '</span><b>' + d.d + '</b></button>'; }).join('');
    const types = ['all'].concat(D.TYPES);
    return pageHero('calendar', 'Programmes', 'La grille des 4 antennes', 'Tout ce qui passe, sur les 4 antennes, heure par heure. Les repères verts indiquent les heures de prière.') +
      '<section class="section-tight" style="padding-top:0"><div class="container"><div class="pg-toolbar"><div class="days" role="group" aria-label="Choisir le jour">' + days + '</div>' +
      '<div class="chips" role="group" aria-label="Filtrer par thème">' + types.map((x) => '<button class="chip" data-action="pg-type" data-v="' + x + '" aria-pressed="' + (S.pg.type === x) + '"' + (x !== 'all' ? ' style="--c:' + TYPE_COLOR[x] + '"' : '') + '>' + (x !== 'all' ? '<span class="dot"></span>' : '') + (x === 'all' ? 'Tous les thèmes' : x) + '</button>').join('') + '</div></div>' +
      pgDesktop() + pgMobile() +
      '<p class="muted small mt-16">' + ic('info', '', '') + ' Grille type de la semaine, simulée pour la maquette. Cliquez sur une émission pour voir le détail.</p></div></section>';
  }
  function showDetail(chId, i) {
    const c = chById(chId), e = D.SCHEDULE[chId][i], m = minOfDay();
    const live = S.pg.day === 0 && m >= toMin(e.s) && m < toMin(e.e) || (G.route() !== 'programmes' && m >= toMin(e.s) && m < toMin(e.e));
    const key = chId + '-' + i, on = !!S.reminders[key];
    const next = [1, 2, 3].map((k) => { const d = simDate(k); return '<li><span>' + WD[d.wd][0].toUpperCase() + WD[d.wd].slice(1) + ' ' + d.d + ' ' + MO[d.m - 1] + '</span><span class="tnum">' + e.s + ' – ' + e.e + '</span></li>'; }).join('');
    return '<div class="drawer-body"><div class="drawer-hero" style="' + chStyle(c) + '"><p class="row" style="gap:8px"><b style="font:900 12px/1 var(--font-display);letter-spacing:.08em;text-transform:uppercase">Studio ' + c.studio + ' · ' + esc(c.short) + '</b>' + (live ? G.badgeLive(true) : '') + '</p>' +
      '<h2>' + esc(e.t) + '</h2><p style="margin-top:6px;font-weight:600">' + e.s + ' – ' + e.e + ' · ' + esc(hostLine(e)) + '</p></div>' +
      '<p>' + esc(e.d) + '</p><p class="row"><span class="badge">' + esc(e.type) + '</span><span class="badge">' + esc(chTheme(c)) + '</span></p>' +
      '<div><h3 class="card-title" style="margin-bottom:10px">Prochaines diffusions</h3><ul class="next-airs">' + next + '</ul></div>' +
      '<div class="stack">' + (live ? '<button class="btn btn-live btn-block" data-action="play" data-ch="' + chId + '">' + ic('play', 'ic-play') + 'Écouter le direct</button>' : '') +
      '<button class="btn btn-primary btn-block" data-action="remind-show" data-key="' + key + '" aria-pressed="' + on + '">' + ic('bell') + (on ? 'Rappel activé' : 'Me rappeler') + '</button>' +
      '<button class="btn btn-ghost btn-block" data-action="ics" data-ch="' + chId + '" data-i="' + i + '">' + ic('calendar') + 'Ajouter à mon agenda</button></div></div>';
  }

  /* ---------- Prière ---------- */
  const DAYS_TO = (y, m, d) => Math.round((Date.UTC(y, m - 1, d) - simDate().date.getTime()) / 86400000);
  function priere() {
    const np = nextPrayer();
    const voices = ['Voix 1 · [Muezzin de référence, à fournir]', 'Voix 2 · [Voix douce, à fournir]', 'Voix 3 · [Voix andalouse, à fournir]'];
    const d = simDate();
    const nDays = new Date(Date.UTC(d.y, d.m, 0)).getUTCDate();
    let rows = '';
    for (let k = 1; k <= nDays; k++) {
      const T = times(0, d.y, d.m, k), wd = new Date(Date.UTC(d.y, d.m - 1, k)).getUTCDay();
      rows += '<tr class="' + (k === d.d ? 'is-today' : '') + (wd === 5 ? ' is-friday' : '') + '"><td>' + WD[wd].slice(0, 3) + '. ' + k + '</td><td class="hij">' + esc(G.P.hijri(d.y, d.m, k, 'fr').replace(/ 1448$/, '')) + '</td>' +
        ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].map((x) => '<td>' + hhmm(T[x]) + '</td>').join('') + '</tr>';
    }
    const fetes = [
      ['Ramadan 1448', 'رمضان', 2027, 2, 8, 'Début vers le lundi 8 février 2027'],
      ['Aïd al-Fitr', 'عيد الفطر', 2027, 3, 9, 'Vers le 9 ou 10 mars 2027'],
      ['Aïd al-Adha', 'عيد الأضحى', 2027, 5, 16, 'Vers le dimanche 16 mai 2027']
    ];
    return '<section class="prayer-hero"><div class="container"><div><nav class="breadcrumb" aria-label="Fil d’Ariane"><a href="#/">Accueil</a>' + ic('chevronRight') + '<span>Prière</span></nav>' +
      '<h1>Horaires de prière à Marseille</h1><p class="countdown-label"><b>' + esc(dateLong()) + '</b> · ' + esc(hijri()) + '</p>' +
      '<p class="countdown-big" data-np-cd aria-live="off">' + G.hms(np.in) + '</p><p class="countdown-label" data-np-label>avant <b>' + G.pName(np.k) + '</b> (' + hhmm(np.at) + ')' + (np.tomorrow ? ' demain' : '') + '</p>' +
      '<div class="row mt-24">' + G.adhanSwitch('on-dark') + '<button class="btn btn-outline-light btn-sm" data-action="adhan-preview">' + ic('eye') + 'Aperçu de la fenêtre de l’adhan</button></div></div>' +
      '<ol class="pt-list" data-block="pthero" aria-label="Horaires du jour">' + G.ptItems() + '</ol></div></section>' +

      '<section class="section"><div class="container"><div class="split"><div class="card card-pad" id="adhan">' +
      '<div class="card-head"><h2 class="card-title">' + ic('volume') + ' L’adhan sur le site</h2>' + G.adhanSwitch() + '</div>' +
      '<p class="muted">Désactivé par défaut. Si vous l’activez, à l’heure de la prière, le direct baisse en fondu, l’adhan est diffusé, puis le direct reprend.</p>' +
      '<h3 class="field-label mt-24">Prière par prière</h3><div class="per-prayer mt-8" data-block="perprayer">' + perPrayer() + '</div>' +
      '<h3 class="field-label mt-24">Voix de l’adhan</h3><div class="voices mt-8">' + voices.map((v, i) => '<div class="voice"><label><input type="radio" name="voice" value="' + (i + 1) + '" data-input="voice"' + (S.adhanVoice === i + 1 ? ' checked' : '') + '>' + esc(v) + '</label>' +
        '<button class="icon-btn" data-action="toast" data-msg="Extrait de la voix ' + (i + 1) + ' : audio fourni par la radio" aria-label="Écouter un extrait">' + ic('play', 'ic-play') + '</button></div>').join('') + '</div>' +
      '<div class="setting mt-16"><span class="setting-label"><b>Notifications</b><span>Un rappel discret 10 min avant chaque prière</span></span>' + G.switchBtn('notif-toggle', S.notif, '<span class="visually-hidden">Notifications</span>') + '</div></div>' +
      '<aside class="card card-pad sticky-side"><h2 class="card-title">' + ic('sliders') + ' Réglages du calcul</h2><div class="settings-list mt-8">' +
      '<div class="setting" style="display:grid"><label class="setting-label" for="method"><b>Méthode de calcul</b><span>Choisissez celle de votre mosquée</span></label>' +
      '<select id="method" class="select" data-input="method">' + Object.keys(G.P.METHODS).map((k) => '<option value="' + k + '"' + (S.method === k ? ' selected' : '') + '>' + esc(G.P.METHODS[k].label) + '</option>').join('') + '</select></div>' +
      '<div class="setting"><span class="setting-label"><b>Ajustement</b><span>Avancer ou retarder tous les horaires</span></span><span class="stepper"><button class="icon-btn" data-action="adjust" data-v="-1" aria-label="Moins une minute">' + ic('minus') + '</button><output data-adjust>' + (S.adjust > 0 ? '+' : '') + S.adjust + ' min</output><button class="icon-btn" data-action="adjust" data-v="1" aria-label="Plus une minute">' + ic('plus') + '</button></span></div>' +
      '<div class="setting"><span class="setting-label"><b>Ville</b><span>Marseille (13) · 43,30° N · 5,37° E</span></span><button class="btn btn-ghost btn-sm" data-action="toast" data-msg="Choix de la ville : prévu en V2">Changer</button></div></div>' +
      '<p class="muted xs mt-8">Les horaires sont calculés. Une mosquée de référence pourra fournir ses propres horaires.</p></aside></div></div></section>' +

      '<section class="section section-alt" id="qibla"><div class="container"><div class="split"><div><p class="eyebrow">' + ic('compass') + 'Qibla</p><h2 class="h2">La direction de La Mecque depuis Marseille</h2>' +
      '<p class="lead">Depuis Marseille, la qibla est orientée à <b>' + G.QIBLA + '°</b>, vers l’est-sud-est. Sur mobile, la boussole utilise le capteur de votre téléphone.</p>' +
      '<button class="btn btn-primary mt-24" data-action="qibla-seek">' + ic('compass') + 'Activer la boussole</button></div>' +
      '<div class="card card-pad compass-card">' + IC.compass(G.QIBLA) + '<p class="muted small">Tournez votre téléphone jusqu’à aligner la Kaaba avec le haut de l’écran.</p></div></div></div></section>' +

      '<section class="section" id="calendrier"><div class="container">' + G.sectionHead('calendar', 'Calendrier', 'Les horaires du mois de ' + MO[d.m - 1], 'Marseille · ' + esc(G.methodLine()), '<button class="btn btn-dark" data-action="print-cal">' + ic('printer') + 'Télécharger / imprimer (PDF)</button>') +
      '<div class="cal-wrap" data-cal><table class="cal-table"><thead><tr><th>Jour</th><th>Hégire</th>' + PRAYERS.map((p) => '<th>' + p.fr + '<small lang="ar">' + p.ar + '</small></th>').join('') + '</tr></thead><tbody>' + rows + '</tbody></table></div></div></section>' +

      '<section class="section section-alt"><div class="container">' + G.sectionHead('mosque', 'Mosquées', 'Les mosquées de Marseille', 'Horaire de la Joumou’a (prière du vendredi) et langue du prêche. Liste fictive pour la maquette.', '') +
      '<div class="mosques"><div class="card card-pad">' + D.MOSQUEES.map((x) => '<div class="mosque"><span class="m-ic">' + ic('mosque') + '</span><span><b>' + esc(x.n) + '</b><br><span>' + esc(x.arr) + ' arrondissement · prêche ' + esc(x.l) + '</span></span><span class="jum">Joumou’a<b>' + x.j + '</b></span></div>').join('') + '</div>' +
      arrMap({ pins: D.MOSQUEES.map((x) => parseInt(x.arr, 10)), readonly: true }) + '</div></div></section>' +

      '<section class="section"><div class="container">' + G.sectionHead('moon', 'Calendrier musulman', 'Prochaines fêtes', '', '') +
      '<div class="fetes">' + fetes.map((f) => '<article class="fete"><p class="j">J-' + DAYS_TO(f[2], f[3], f[4]) + ' <small>jours</small></p><h3>' + f[0] + '</h3><p class="ar" lang="ar">' + f[1] + '</p><p>' + f[5] + '</p><p class="reserve">Sous réserve de l’observation de la lune.</p></article>').join('') + '</div>' +
      '<div class="mt-32"><p class="eyebrow">' + ic('book') + 'Le rappel du jour</p><p class="placeholder-text">[Texte fourni par la radio]</p></div></div></section>';
  }
  function perPrayer() {
    return G.SALAT.map((k) => '<button data-action="adhan-per" data-k="' + k + '" aria-pressed="' + !!S.adhanPer[k] + '">' + ic(S.adhanPer[k] ? 'bell' : 'x') + G.PR[k].fr + '</button>').join('');
  }
  function calendarPrint() {
    const d = simDate(), nDays = new Date(Date.UTC(d.y, d.m, 0)).getUTCDate();
    let rows = '';
    for (let k = 1; k <= nDays; k++) {
      const T = times(0, d.y, d.m, k), wd = new Date(Date.UTC(d.y, d.m - 1, k)).getUTCDay();
      const ram = S.season === 'ramadan';
      rows += '<tr><td>' + WD[wd].slice(0, 3) + '. ' + k + '</td><td>' + esc(G.P.hijri(d.y, d.m, k, 'fr')) + '</td>' + (ram ? '<td><b>' + hhmm(T.fajr - 10) + '</b></td>' : '') + ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].map((x) => '<td>' + (ram && x === 'maghrib' ? '<b>' + hhmm(T[x]) + '</b>' : hhmm(T[x])) + '</td>').join('') + '</tr>';
    }
    return '<h1>Radio Gazelle 98 FM · ' + (S.season === 'ramadan' ? 'Imsakiya de Marseille' : 'Horaires de prière de Marseille') + ' · ' + MO[d.m - 1] + ' ' + d.y + '</h1><p>' + esc(G.methodLine()) + '</p>' +
      '<table class="cal-table"><thead><tr><th>Jour</th><th>Hégire</th>' + (S.season === 'ramadan' ? '<th>Imsak</th>' : '') + PRAYERS.map((p) => '<th>' + p.fr + '</th>').join('') + '</tr></thead><tbody>' + rows + '</tbody></table>';
  }

  /* ---------- Carte des arrondissements ---------- */
  const REPORTAGES = {
    1: 'Noailles : le marché des Capucins fête ses commerçants', 2: 'La Joliette : du port aux nouveaux bureaux', 3: 'Belle de Mai : la friche qui fait danser les jeunes',
    13: 'Malpassé : un jardin partagé au pied des tours', 14: 'La Busserine : les U15 champions !', 15: 'Saint-Louis : le dernier cordonnier du quartier',
    16: 'L’Estaque : les pêcheurs racontent', 4: 'Les Chartreux : la boulangerie ouverte depuis 1962', 7: 'Endoume : la corniche des familles'
  };
  function arrItems(n) {
    const items = [];
    if (REPORTAGES[n]) items.push({ ic: 'news', c: '98fm', t: REPORTAGES[n], k: 'Reportage' });
    D.ASSOCIATIONS.filter((a) => parseInt(a.arr, 10) === n).forEach((a) => items.push({ ic: 'users', c: 'debats', t: a.n + ' — ' + a.d, k: 'Association' }));
    D.EVENTS.filter((e) => parseInt(e.arr, 10) === n).forEach((e) => items.push({ ic: 'calendar', c: 'solidarite', t: e.t + ' · ' + e.wd + ' ' + e.day + ' ' + e.mon, k: 'Événement' }));
    D.MOSQUEES.filter((x) => parseInt(x.arr, 10) === n).forEach((x) => items.push({ ic: 'mosque', c: '98fm', t: x.n + ' · Joumou’a ' + x.j, k: 'Mosquée' }));
    if (S.season === 'ramadan') D.IFTARS.filter((x) => parseInt(x.arr, 10) === n).forEach((x) => items.push({ ic: 'utensils', c: 'debats', t: x.n + ' · ' + x.h, k: 'Iftar solidaire' }));
    items.push({ ic: 'mic', c: 'musique', t: 'Micro-trottoir : qu’aimez-vous dans votre quartier ?', k: 'Micro-trottoir' });
    return items;
  }
  function arrMap(opts) {
    opts = opts || {};
    const tiles = D.ARRONDISSEMENTS.map((a) => {
      const n = a[0], cnt = arrItems(n).length, sel = !opts.readonly && S.arr === n, pin = opts.pins && opts.pins.indexOf(n) >= 0;
      return '<button class="arr-tile" style="grid-column:' + (a[2] + 2) + ';grid-row:' + (a[3] + 1) + ';--d:' + Math.min(4, cnt - 1) + '"' + (opts.readonly ? ' tabindex="-1" aria-hidden="true"' : ' data-action="arr" data-n="' + n + '" aria-pressed="' + sel + '"') + '>' +
        '<b>' + n + '<sup>' + (n === 1 ? 'er' : 'e') + '</sup></b><span>' + esc(a[1]) + '</span>' + (opts.readonly ? '' : '<span class="arr-count">' + cnt + '</span>') +
        (pin ? '<span class="arr-pin">' + ic('pin') + '</span>' : '') + (n === 2 && !pin ? '<span class="arr-pin" style="color:var(--bleu)">' + ic('ship') + '</span>' : '') + '</button>';
    }).join('');
    return '<div class="arr-map"' + (opts.readonly ? '' : ' data-block="arrmap"') + ' role="group" aria-label="Carte des 16 arrondissements de Marseille"><div class="arr-sea"><span>Mer Méditerranée</span></div>' + tiles + '</div>';
  }
  function arrPanel() {
    const a = D.ARRONDISSEMENTS.find((x) => x[0] === S.arr);
    const items = arrItems(S.arr);
    return '<div class="card arr-panel" data-block="arrpanel" aria-live="polite"><p class="eyebrow">' + ic('pin') + 'Marseille ' + (S.arr === 1 ? '1er' : S.arr + 'e') + ' arrondissement</p><h3>' + esc(a[1]) + '</h3>' +
      '<div class="arr-items">' + items.map((x) => { const c = chById(x.c); return '<div class="arr-it" style="' + chStyle(c) + '"><span class="ic-wrap">' + ic(x.ic) + '</span><span><b>' + esc(x.t) + '</b><span>' + esc(x.k) + '</span></span></div>'; }).join('') + '</div>' +
      '<button class="btn btn-ghost btn-sm mt-16" data-action="toast" data-msg="Proposition envoyée à la rédaction (simulation)">' + ic('plus') + 'Proposer un sujet dans ce quartier</button></div>';
  }

  /* ---------- Communauté ---------- */
  function dediForm(inModal) {
    const id = inModal ? 'm' : 'p';
    return '<form class="form-grid" data-form="dedicace">' +
      '<div class="field"><label for="d-n-' + id + '">' + t('Prénom') + '</label><input id="d-n-' + id + '" name="n" class="input" required maxlength="30" autocomplete="given-name"></div>' +
      '<div class="field"><label for="d-p-' + id + '">' + t('Quartier ou ville') + '</label><input id="d-p-' + id + '" name="p" class="input" required maxlength="30" placeholder="' + t('13015, Oran, Bruxelles…') + '"></div>' +
      '<div class="field full"><label for="d-to-' + id + '">' + t('Pour qui ?') + '</label><input id="d-to-' + id + '" name="to" class="input" maxlength="60" placeholder="' + t('pour ma mère à Oran') + '"></div>' +
      '<div class="field full"><label for="d-m-' + id + '">' + t('Votre message') + '</label><textarea id="d-m-' + id + '" name="m" class="textarea" required maxlength="200" placeholder="' + t('200 caractères maximum') + '"></textarea></div>' +
      '<div class="field"><label for="d-c-' + id + '">' + t('Sur quelle antenne ?') + '</label><select id="d-c-' + id + '" name="c" class="select">' + CH.map((c) => '<option value="' + c.id + '"' + (c.id === S.ch ? ' selected' : '') + '>' + esc(chName(c)) + '</option>').join('') + '</select></div>' +
      '<div class="field"><label for="d-t-' + id + '">' + t('Titre souhaité') + ' <span class="muted">(' + t('facultatif') + ')</span></label><input id="d-t-' + id + '" name="t" class="input" placeholder="Ya Rayah…"></div>' +
      '<label class="check full"><input type="checkbox" required> ' + t('J’accepte que ma dédicace soit lue à l’antenne et publiée sur le site.') + '</label>' +
      '<div class="full"><button class="btn btn-primary btn-lg">' + ic('send') + t('Envoyer ma dédicace') + '</button></div></form>';
  }
  function vocalStudio() {
    const r = S.rec || (S.rec = { state: 'idle', t: 0, consent: false, play: false });
    const time = '0:' + pad(Math.min(60, Math.floor(r.t))) + ' / 1:00';
    let actions = '';
    if (r.state === 'idle') actions = '<p class="muted">' + t('Appuyez sur le micro pour enregistrer (60 s maximum).') + '</p>';
    if (r.state === 'rec') actions = '<button class="btn btn-live" data-action="rec-stop">' + ic('stop') + t('Arrêter l’enregistrement') + '</button>';
    if (r.state === 'done') {
      actions = '<div class="row" style="justify-content:center"><button class="btn btn-ghost" data-action="rec-play">' + ic(r.play ? 'pause' : 'play', r.play ? '' : 'ic-play') + (r.play ? t('Pause') : t('Réécouter')) + '</button><button class="btn btn-ghost" data-action="rec-reset">' + ic('refresh') + t('Recommencer') + '</button></div>' +
        '<label class="check" style="max-width:420px;text-align:start"><input type="checkbox" data-input="rec-consent"' + (r.consent ? ' checked' : '') + '> ' + t('J’accepte que mon message soit diffusé à l’antenne et sur le site de Radio Gazelle.') + '</label>' +
        '<button class="btn btn-primary btn-lg" data-action="rec-send"' + (r.consent ? '' : ' disabled') + '>' + ic('send') + t('Envoyer à la radio') + '</button>';
    }
    if (r.state === 'sent') actions = '<p class="badge badge-ok" style="font-size:15px;padding:10px 16px">' + ic('checkCircle') + t('Merci ! Votre message est bien arrivé au studio.') + '</p><button class="btn btn-ghost btn-sm" data-action="rec-reset">' + t('Enregistrer un autre message') + '</button>';
    return '<div class="vocal-studio' + (r.state === 'rec' || r.play ? ' is-recording' : '') + '" data-block="vocal">' +
      '<button class="bonnette-btn' + (r.state === 'rec' ? ' is-rec' : '') + '" data-action="' + (r.state === 'rec' ? 'rec-stop' : 'rec-start') + '" aria-label="' + (r.state === 'rec' ? t('Arrêter l’enregistrement') : t('Commencer l’enregistrement')) + '"' + (r.state === 'sent' ? ' disabled' : '') + '>' + IC.bonnette() + '</button>' +
      '<div class="rec-wave" aria-hidden="true">' + '<i></i>'.repeat(28) + '</div><p class="rec-time" data-rec-time>' + time + '</p>' + actions + '</div>';
  }
  function communaute() {
    return pageHero('users', 'Communauté', 'La radio, c’est vous', 'Dédicaces, messages vocaux, carnet, agenda : chaque jour, la communauté prend l’antenne.', '<p class="script" style="font-size:34px;color:var(--rouge);margin-top:12px;transform:rotate(-2deg);display:inline-block">Saha à tous !</p>') +
      '<section class="section-tight" id="dedicaces" style="padding-top:0"><div class="container"><div class="split"><div class="card card-pad"><h2 class="card-title" style="font-size:22px">' + ic('heart') + ' Envoyer une dédicace</h2><p class="muted small mt-8" style="margin-bottom:18px">Elle sera lue à l’antenne et affichée sur le mur.</p>' + dediForm(false) + '</div>' +
      '<div class="card card-pad wall-card"><div class="card-head"><h2 class="card-title">Le mur des dédicaces</h2><div class="row" style="gap:6px">' + G.badgeLive() + '<button class="icon-btn" data-action="wall-pause" aria-pressed="' + S.wallPaused + '" aria-label="Mettre le défilement en pause">' + ic(S.wallPaused ? 'play' : 'pause') + '</button></div></div>' + G.wall(S.dedicaces) + '</div></div></div></section>' +
      '<section class="section" id="vocal"><div class="container"><div class="card">' + '<div class="split" style="align-items:center"><div class="card-pad"><p class="eyebrow">' + ic('mic') + 'Message vocal</p><h2 class="h2">Laissez un vocal à l’antenne</h2>' +
      '<p class="lead">Une dédicace, un témoignage, une question pour l’invité ? Parlez, on vous écoute. Les meilleurs messages passent à l’antenne.</p><ul class="ic-list mt-16 small"><li>' + ic('clock') + ' 60 secondes maximum</li><li>' + ic('refresh') + ' Réécoutez avant d’envoyer</li><li>' + ic('lock') + ' Diffusé seulement avec votre accord</li></ul></div>' + vocalStudio() + '</div></div></div></section>' +
      '<section class="section section-alt" id="carnet"><div class="container">' + G.sectionHead('book', 'Le carnet', 'Les nouvelles de la communauté', 'Publication après validation par la radio.', '<button class="btn btn-ghost btn-sm" data-action="toast" data-msg="Formulaire d’annonce : simulé dans la maquette">' + ic('plus') + 'Publier une annonce</button>') +
      '<div class="carnet"><div><h3 class="h3" style="margin-bottom:14px">Mabrouk !</h3>' + D.CARNET.mabrouk.map((x) => '<article class="mabrouk"><span class="m-ic">' + ic({ Naissance: 'heart', Mariage: 'sparkles', Diplôme: 'graduation', 'Retour du Hajj': 'star' }[x.k] || 'gift') + '</span><div><span class="k">' + esc(x.k) + '</span><p>' + esc(x.t) + '</p></div></article>').join('') + '</div>' +
      '<div><h3 class="h3" style="margin-bottom:14px">Avis de décès</h3>' + D.CARNET.deces.map((x, i) => '<article class="avis"><p class="avis-formula" lang="ar" dir="rtl">إنا لله وإنا إليه راجعون</p><p class="avis-name">' + esc(x.n) + '</p>' +
        '<p>' + x.a + ' ans · originaire de ' + esc(x.o) + '</p><p>' + esc(x.pr) + '</p><p>' + esc(x.f) + '</p><button class="btn btn-ghost btn-sm" data-action="condoleances" data-i="' + i + '">Présenter ses condoléances</button></article>').join('') + '</div></div></div></section>' +
      '<section class="section" id="agenda"><div class="container">' + G.sectionHead('calendar', 'Agenda communautaire', 'Ce qui se passe près de chez vous', '', '<button class="btn btn-primary btn-sm" data-action="open-event-form">' + ic('plus') + 'Proposer un événement</button>') +
      comAgenda() + '</div></section>' +
      '<section class="section section-alt"><div class="container">' + G.sectionHead('trophy', 'Concours et jeux', 'Jouez avec la Gazelle', '', '') + '<div class="contests">' +
      '<div class="card card-pad"><p class="eyebrow">' + ic('music') + 'Le quiz du chaâbi</p><h3 class="h3">Qui chante « Ya Rayah » à l’origine ?</h3><div class="quiz-opts" data-block="quiz">' + quizOpts() + '</div></div>' +
      '<div class="card card-pad"><p class="eyebrow">' + ic('gift') + 'À gagner</p><h3 class="h3">2 places pour la Nuit du chaâbi</h3><p class="muted mt-8">Samedi 19 décembre, 20 h, Belsunce. Tirage au sort vendredi à 18 h sur la 98 FM.</p><button class="btn btn-primary mt-16" data-action="toast" data-msg="Participation enregistrée (simulation) : bonne chance !">Je participe</button></div></div></div></section>';
  }
  function comAgenda() {
    const types = ['all', 'Concert', 'Solidarité', 'Débat', 'Emploi', 'Permanence', 'Jeunesse', 'Culture'];
    const arrs = ['all'].concat(Array.from(new Set(D.EVENTS.map((e) => e.arr))));
    const evs = D.EVENTS.filter((e) => (S.comArr === 'all' || e.arr === S.comArr) && (S.comType === 'all' || e.type === S.comType) && (!S.comFree || e.free));
    return '<div data-block="comagenda"><div class="filters-bar"><label class="visually-hidden" for="com-arr">Quartier</label><select id="com-arr" class="select" data-input="com-arr">' + arrs.map((a) => '<option value="' + a + '"' + (S.comArr === a ? ' selected' : '') + '>' + (a === 'all' ? 'Tous les quartiers' : a + ' arrondissement') + '</option>').join('') + '</select>' +
      '<div class="chips">' + types.map((x) => '<button class="chip" data-action="com-type" data-v="' + x + '" aria-pressed="' + (S.comType === x) + '">' + (x === 'all' ? 'Tous les types' : x) + '</button>').join('') + '</div>' + G.switchBtn('com-free', S.comFree, 'Gratuit uniquement') + '</div>' +
      '<div class="split"><div class="grid-2" style="align-content:start">' + (evs.length ? evs.map(G.eventCard).join('') : '<p class="empty" style="grid-column:1/-1">Aucun événement ne correspond à ces filtres.</p>') + '</div>' +
      '<div class="sticky-side">' + arrMap({ pins: evs.map((e) => parseInt(e.arr, 10)), readonly: true }) + '<p class="muted xs mt-8">' + ic('pin') + ' Les épingles rouges situent les événements filtrés.</p></div></div></div>';
  }
  const QUIZ = ['Rachid Taha', 'Dahmane El Harrachi', 'Khaled'];
  function quizOpts() {
    const a = S.quiz;
    return QUIZ.map((q, i) => '<button class="quiz-opt' + (a != null && i === 1 ? ' is-right' : '') + (a === i && i !== 1 ? ' is-wrong' : '') + '" data-action="quiz" data-i="' + i + '"' + (a != null ? ' disabled' : '') + '>' + esc(q) + (a != null && i === 1 ? ' — ' + 'bonne réponse : il l’a écrite et chantée en 1973.' : '') + '</button>').join('');
  }

  /* ---------- Podcasts ---------- */
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const podTheme = (p) => (p.show === 'Les contes de Djeha' ? 'Jeunesse' : { '98fm': 'Culture', solidarite: 'Pratique', musique: 'Musique', debats: 'Débat' }[p.ch]);
  const fmt = (sec) => Math.floor(sec / 60) + ':' + pad(Math.floor(sec % 60));
  function podResults() {
    const f = S.pod, q = norm(f.q.trim());
    const list = D.PODCASTS.filter((p) => {
      if (f.ch !== 'all' && p.ch !== f.ch) return false;
      if (f.theme !== 'all' && podTheme(p) !== f.theme) return false;
      if (f.lang !== 'all' && norm(p.lang).indexOf(norm(f.lang)) < 0) return false;
      if (f.dur === 'short' && p.dur >= 20) return false;
      if (f.dur === 'mid' && (p.dur < 20 || p.dur > 45)) return false;
      if (f.dur === 'long' && p.dur <= 45) return false;
      return true;
    }).map((p) => {
      if (!q) return { p };
      const hay = norm(p.t + ' ' + p.show + ' ' + p.sum + ' ' + p.chap.map((c) => c[1]).join(' '));
      const hit = (p.transcript || []).find((l) => norm(l[1]).indexOf(q) >= 0);
      if (hit) return { p, hit };
      return hay.indexOf(q) >= 0 ? { p } : null;
    }).filter(Boolean);
    if (!list.length) return '<div class="pod-grid" data-block="podgrid"><p class="empty" style="grid-column:1/-1">Aucun épisode ne correspond. Essayez « retraite », « Belsunce » ou « raï ».</p></div>';
    return '<div class="pod-grid" data-block="podgrid">' + list.map((r) => {
      let card = G.podCard(r.p);
      if (r.hit) {
        const txt = esc(r.hit[1]);
        const i = norm(r.hit[1]).indexOf(q);
        const hl = i >= 0 ? esc(r.hit[1].slice(0, i)) + '<mark>' + esc(r.hit[1].slice(i, i + q.length)) + '</mark>' + esc(r.hit[1].slice(i + q.length)) : txt;
        card = card.replace('</p></div></article>', '</p><p class="search-hit"><time>' + fmt(r.hit[0]) + '</time>« ' + hl + ' »</p></div></article>');
      }
      return card;
    }).join('') + '</div>';
  }
  function podcasts() {
    const f = S.pod;
    const sel = (key, opts) => '<select class="select" data-input="pod-' + key + '" aria-label="' + key + '">' + opts.map((o) => '<option value="' + o[0] + '"' + (f[key] === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select>';
    return pageHero('podcast', 'Podcasts & replays', 'Réécoutez, où que vous soyez', 'Les émissions des 4 antennes, avec chapitres et transcriptions. Cherchez même dans ce qui a été dit.') +
      '<section class="section-tight" style="padding-top:0"><div class="container"><div class="pod-filters"><div class="pod-search">' + ic('search') +
      '<label class="visually-hidden" for="pod-q">Rechercher dans les podcasts</label><input id="pod-q" class="input" type="search" data-input="pod-q" value="' + esc(f.q) + '" placeholder="Rechercher dans ce qui a été dit : « relevé de carrière », « Belsunce »…"></div>' +
      '<div class="pod-filter-row"><div class="chips">' + [['all', 'Toutes les antennes']].concat(CH.map((c) => [c.id, c.short])).map((c) => '<button class="chip" data-action="pod-ch" data-v="' + c[0] + '" aria-pressed="' + (f.ch === c[0]) + '"' + (c[0] !== 'all' ? ' style="' + chStyle(chById(c[0])) + '"' : '') + '>' + (c[0] !== 'all' ? '<span class="dot"></span>' : '') + esc(c[1]) + '</button>').join('') + '</div>' +
      sel('theme', [['all', 'Tous les thèmes'], ['Culture', 'Culture'], ['Pratique', 'Pratique'], ['Musique', 'Musique'], ['Débat', 'Débat'], ['Jeunesse', 'Jeunesse']]) +
      sel('lang', [['all', 'Toutes les langues'], ['français', 'Français'], ['arabe', 'Arabe'], ['darija', 'Darija']]) +
      sel('dur', [['all', 'Toutes durées'], ['short', 'Moins de 20 min'], ['mid', '20 à 45 min'], ['long', 'Plus de 45 min']]) + '</div></div>' +
      podResults() + '</div></section>';
  }
  function episodeBody(p) {
    const c = chById(p.ch), pos = S.ep.id === p.id ? S.ep.pos : 0, total = p.dur * 60, playing = S.ep.id === p.id && S.ep.playing;
    const chSec = p.chap.map((x) => { const [mm, ss] = x[0].split(':').map(Number); return mm * 60 + ss; });
    let cur = 0; chSec.forEach((s, i) => { if (pos >= s) cur = i; });
    return '<div class="ep-player" data-block="epplayer" data-arg="' + p.id + '" style="' + chStyle(c) + '"><div class="ep-controls">' +
      '<button class="icon-btn" data-action="ep-seek-rel" data-v="-15" aria-label="Reculer de 15 secondes">' + ic('rewind') + '</button>' +
      '<button class="play-btn" style="' + chStyle(c) + '" data-action="ep-toggle" data-id="' + p.id + '" aria-label="' + (playing ? 'Pause' : 'Lecture') + '">' + G.playIcon(playing) + '</button>' +
      '<button class="icon-btn" data-action="ep-seek-rel" data-v="30" aria-label="Avancer de 30 secondes" style="transform:scaleX(-1)">' + ic('rewind') + '</button>' +
      '<div class="grow"><p style="font-weight:700;color:#fff" data-ep-chap>' + esc(p.chap[cur][1]) + '</p><p class="xs" style="color:#A8B5AD">Chapitre ' + (cur + 1) + ' / ' + p.chap.length + '</p></div></div>' +
      '<div class="ep-progress" data-action="ep-bar" data-id="' + p.id + '" role="slider" aria-label="Position" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + Math.floor(pos) + '" tabindex="0"><i data-ep-bar style="width:' + (pos / total * 100).toFixed(2) + '%"></i>' +
      chSec.slice(1).map((s) => '<span class="chap-mark" style="left:' + (s / total * 100).toFixed(2) + '%"></span>').join('') + '</div>' +
      '<div class="ep-time"><span data-ep-pos>' + fmt(pos) + '</span><span>' + fmt(total) + '</span></div></div>';
  }
  function transcriptHtml(p) {
    const pos = S.ep.id === p.id ? S.ep.pos : 0;
    if (!p.transcript) {
      return '<div class="transcript" data-block="transcript" data-arg="' + p.id + '"><p class="placeholder-text">Transcription automatique en cours de traitement.<br>Elle sera synchronisée avec l’audio, comme pour l’épisode « Retraite des chibanis ».</p>' +
        '<p class="mt-16"><a class="link-more" href="#/podcasts/p4">Voir un exemple ' + ic('arrowRight') + '</a></p></div>';
    }
    let cur = -1; p.transcript.forEach((l, i) => { if (pos >= l[0]) cur = i; });
    return '<div class="transcript" data-block="transcript" data-arg="' + p.id + '" aria-label="Transcription synchronisée">' + p.transcript.map((l, i) =>
      '<button class="tr-line' + (i === cur ? ' is-current' : '') + (i < cur ? ' is-done' : '') + '" data-action="ep-seek" data-id="' + p.id + '" data-t="' + l[0] + '"><time>' + fmt(l[0]) + '</time><span>' + esc(l[1]) + '</span></button>').join('') +
      '<p class="muted xs" style="padding:10px 12px">' + t('Transcription automatique, peut contenir des erreurs.') + '</p></div>';
  }
  function episode(id) {
    const p = D.PODCASTS.find((x) => x.id === id) || D.PODCASTS[3], c = chById(p.ch);
    return '<section class="section-tight"><div class="container"><nav class="breadcrumb" aria-label="Fil d’Ariane"><a href="#/">Accueil</a>' + ic('chevronRight') + '<a href="#/podcasts">Podcasts</a>' + ic('chevronRight') + '<span>' + esc(p.show) + '</span></nav>' +
      '<div class="episode" style="' + chStyle(c) + '"><div><div class="ph ep-cover" style="' + chStyle(c) + '">' + ic(G.CH_ICON[c.id], 'ph-ic') + '<span class="ph-label">' + esc(c.name) + ' · ' + esc(p.show) + '</span></div>' + episodeBody(p) +
      '<div class="row mt-16"><button class="btn btn-ghost btn-sm" data-action="ep-share" data-id="' + p.id + '">' + ic('share') + 'Partager un extrait de 30 s</button><button class="btn btn-ghost btn-sm" data-action="ep-download">' + ic('download') + 'Télécharger (hors connexion)</button>' +
      '<button class="btn btn-wa btn-sm" data-action="toast" data-msg="Lien de l’épisode prêt à partager sur WhatsApp (simulation)">' + ic('whatsapp') + 'WhatsApp</button></div></div>' +
      '<div><span class="tag">' + esc(c.short) + '</span><h1 class="mt-8" style="font-size:clamp(28px,3.4vw,42px);font-weight:900;letter-spacing:-.03em">' + esc(p.t) + '</h1>' +
      '<p class="muted mt-8">' + esc(p.show) + ' · ' + esc(p.date) + ' · ' + p.dur + ' min · ' + esc(p.lang) + '</p><p class="mt-16" style="font-size:17px">' + esc(p.sum) + '</p>' +
      '<h2 class="card-title mt-24">Chapitres</h2><div class="chapters" data-block="chapters" data-arg="' + p.id + '">' + chaptersHtml(p) + '</div>' +
      '<h2 class="card-title mt-24" style="margin-bottom:10px">Transcription</h2>' + transcriptHtml(p) + '</div></div></div></section>' +
      '<section class="section"><div class="container">' + G.sectionHead('podcast', 'À écouter aussi', 'Dans la même veine', '', '') + '<div class="grid-3">' + D.PODCASTS.filter((x) => x.id !== p.id).sort((a, b) => (b.ch === p.ch) - (a.ch === p.ch)).slice(0, 3).map(G.podCard).join('') + '</div></div></section>';
  }
  function chaptersHtml(p) {
    const pos = S.ep.id === p.id ? S.ep.pos : 0;
    const chSec = p.chap.map((x) => { const [mm, ss] = x[0].split(':').map(Number); return mm * 60 + ss; });
    let cur = 0; chSec.forEach((s, i) => { if (pos >= s) cur = i; });
    return p.chap.map((x, i) => '<button class="chapter' + (i === cur ? ' is-current' : '') + '" data-action="ep-seek" data-id="' + p.id + '" data-t="' + chSec[i] + '"><time>' + x[0] + '</time><span>' + esc(x[1]) + '</span>' + (i === cur ? ic('audio') : '') + '</button>').join('');
  }

  /* ---------- Marseille & Bled ---------- */
  function bled() {
    const weatherIcon = { sun: 'sun', 'cloud-sun': 'cloudSun', cloud: 'cloud', wind: 'wind' };
    return pageHero('globe', 'Marseille & Bled', 'Des quartiers de Marseille jusqu’au bled', 'L’info des 16 arrondissements, l’heure et la météo de là-bas, les départs du port et les adresses de la communauté.') +
      '<section class="section-tight" id="carte" style="padding-top:0"><div class="container">' + G.sectionHead('map', 'Carte interactive', 'Les 16 arrondissements', 'Reportages, associations, événements et micro-trottoirs, quartier par quartier.', '') +
      '<div class="arr-wrap">' + arrMap() + arrPanel() + '</div></div></section>' +
      '<section class="section section-alt"><div class="container">' + G.sectionHead('sun', 'Le bled en direct', 'Heure et météo de là-bas', 'Même heure qu’à Marseille en hiver.', '') +
      '<div class="grid-3">' + D.BLED.map((b) => '<div class="card card-pad row" style="justify-content:space-between"><span><b style="font:800 18px/1.2 var(--font-display)">' + esc(b.c) + '</b> <span class="ar muted" lang="ar">' + b.ar + '</span><br><span class="muted small tnum" data-clock-hm>' + hhmm(minOfDay()) + '</span></span>' +
        '<span class="row" style="gap:8px;font:800 24px/1 var(--font-display)">' + ic(weatherIcon[b.w]) + b.temp + '\u00a0°C</span></div>').join('') + '</div>' +
      '<div class="grid-3 mt-24">' + D.RATES.map((r) => '<div class="card card-pad"><p class="muted small">1 € =</p><p style="font:900 34px/1.1 var(--font-display)">' + r.v + ' <span style="font-size:18px">' + r.code + '</span></p><p class="muted small">' + esc(r.label) + ' · taux officiel</p></div>').join('') + '</div>' +
      '<p class="muted xs mt-8">Taux fictifs pour la maquette. En production : source officielle, mise à jour quotidienne.</p></div></section>' +
      '<section class="section"><div class="container">' + G.sectionHead('ship', 'Traversée (l’été)', 'Départs du port de Marseille', 'Affiché en page d’accueil pendant la saison des traversées (mode Traversée).', '') + G.departuresBoard(false) +
      '<div class="tips mt-24"><div class="tip">' + ic('clock') + '<b>Arrivez tôt</b><span>Présentez-vous au port au moins 3 h avant le départ avec un véhicule.</span></div>' +
      '<div class="tip">' + ic('briefcase') + '<b>Vos papiers</b><span>Passeport, carte grise, assurance internationale : vérifiez tout la veille.</span></div>' +
      '<div class="tip">' + ic('radio') + '<b>Restez à l’écoute</b><span>Retards et infos du port en direct sur la 98 FM et sur le fil Gazelle.</span></div></div>' +
      '<div class="card card-pad mt-24"><div class="card-head"><h3 class="card-title">' + ic('heart') + ' Vos dédicaces « Bon voyage »</h3><button class="btn btn-primary btn-sm" data-action="open-dedicace">Envoyer un « Bon voyage »</button></div>' +
      '<div class="grid-3"><div class="dedi"><p class="dedi-head"><b>Rachid</b><span>(13014)</span></p><p class="dedi-msg">« Bonne traversée à ma sœur et ses enfants, embrassez Béjaïa pour nous ! »</p></div>' +
      '<div class="dedi"><p class="dedi-head"><b>La famille Benali</b><span>(Aubagne)</span></p><p class="dedi-msg">« En route pour Oran, à bientôt Marseille ! »</p></div><div class="dedi"><p class="dedi-head"><b>Yasmine</b><span>(Lyon)</span></p><p class="dedi-msg">« Tanger Med, nous voilà ! Merci la Gazelle pour la route. »</p></div></div></div></div></section>' +
      '<section class="section section-alt"><div class="container">' + G.sectionHead('landmark', 'Consulats et démarches', 'Les fiches pratiques', '', '') +
      '<div class="grid-3">' + D.CONSULATS.map((x) => '<article class="card card-pad stack" style="gap:10px"><h3 class="h3">' + esc(x.p) + '</h3><p class="muted small">' + esc(x.n) + '</p><ul class="list-rows">' +
        ['Passeport et carte consulaire', 'État civil et transcriptions', 'Rapatriement et décès', 'Prise de rendez-vous'].map((f) => '<li class="list-row"><span>' + f + '</span>' + ic('chevronRight') + '</li>').join('') + '</ul><p class="xs muted">Adresses, horaires et liens officiels à compléter.</p></article>').join('') + '</div></div></section>' +
      '<section class="section"><div class="container">' + G.sectionHead('store', 'Les adresses de la communauté', 'Commerces partenaires', 'Restaurants, pâtisseries, épiceries… et un petit cadeau pour les auditeurs.', '<button class="btn btn-ghost btn-sm" data-action="toast" data-msg="Formulaire partenaire : simulé">Devenir commerce partenaire</button>') +
      '<div class="grid-4">' + D.COMMERCES.map((x) => '<article class="card shop"><span class="badge">' + esc(x.arr) + ' arr.</span><h3 class="h3">' + esc(x.n) + '</h3><p class="muted small">' + esc(x.k) + '</p><p class="shop-offer">' + ic('gift') + esc(x.o) + '</p></article>').join('') + '</div></div></section>';
  }

  /* ---------- Soutenir, annonceurs, à propos ---------- */
  function donRecap() {
    const v = S.don.amount === 'other' ? (S.don.other || 30) : S.don.amount;
    return 'Votre don de <b>' + v + ' €' + (S.don.freq === 'month' ? ' par mois' : '') + '</b> ne vous coûte que <b>' + (v * 0.34).toFixed(2).replace('.', ',') + ' €</b> après réduction d’impôt*.';
  }
  function donCard() {
    const am = [5, 10, 20, 50];
    const v = S.don.amount === 'other' ? (S.don.other || 30) : S.don.amount;
    return '<div class="support-card" data-block="don"><h2 class="h3">Faire un don</h2>' +
      '<div class="segmented mt-16" role="group" aria-label="Fréquence"><button data-action="don-freq" data-v="once" aria-pressed="' + (S.don.freq === 'once') + '">Ponctuel</button><button data-action="don-freq" data-v="month" aria-pressed="' + (S.don.freq === 'month') + '">Mensuel</button></div>' +
      '<div class="amounts">' + am.map((a) => '<button class="amount" data-action="don-amount" data-v="' + a + '" aria-pressed="' + (S.don.amount === a) + '">' + a + ' €</button>').join('') + '<button class="amount" data-action="don-amount" data-v="other" aria-pressed="' + (S.don.amount === 'other') + '" style="font-size:15px">Autre</button></div>' +
      (S.don.amount === 'other' ? '<div class="field mt-16"><label for="don-other">Montant libre (€)</label><input id="don-other" class="input" type="number" min="1" value="' + v + '" data-input="don-other"></div>' : '') +
      '<p class="mt-16" data-don-recap>' + donRecap() + '</p>' +
      '<button class="btn btn-primary btn-lg mt-16" data-action="don-submit">' + ic('heart') + 'Je donne</button><p class="xs muted mt-8">* Si la radio est éligible au reçu fiscal (à vérifier). Paiement simulé.</p></div>';
  }
  function soutenir() {
    return pageHero('heart', 'Soutenir', 'Faites vivre votre radio', 'Radio Gazelle est une radio associative, locale et solidaire. Chaque don compte.') +
      '<section class="section-tight" style="padding-top:0"><div class="container"><div class="split">' + donCard() +
      '<aside class="card card-pad"><h2 class="card-title">À quoi sert votre don ?</h2><ul class="stack mt-16">' + [['mic', 'Garder 4 studios ouverts et équipés'], ['graduation', 'Former les jeunes de l’Académie Gazelle'], ['handHeart', 'Donner la parole aux associations'], ['radio', 'Diffuser gratuitement, partout']].map((x) => '<li class="row" style="flex-wrap:nowrap"><span class="module-ic" style="--c:var(--vert);width:44px;height:44px;border-radius:14px">' + ic(x[0]) + '</span><b>' + x[1] + '</b></li>').join('') + '</ul></aside></div></div></section>' +
      '<section class="section section-alt"><div class="container">' + G.sectionHead('star', 'Adhésion', 'Les Amis de la Gazelle', 'Rejoignez celles et ceux qui font vivre la radio toute l’année.', '') +
      '<div class="tiers">' + [['Ami', '2', ['La newsletter des Amis', 'Votre prénom à l’antenne pour la nouvelle année']], ['Pilier', '5', ['Tout de l’offre Ami', 'Invitations aux émissions en public', 'Le mug Radio Gazelle'], true], ['Mécène', '15', ['Tout de l’offre Pilier', 'Visite des studios en famille', 'Votre nom sur le mur des donateurs']]].map((x) =>
        '<article class="tier' + (x[3] ? ' is-featured' : '') + '"' + (x[3] ? ' data-flag="Le plus choisi"' : '') + '><h3 class="h3">' + x[0] + '</h3><p class="price">' + x[1] + ' € <small>/ mois</small></p><ul>' + x[2].map((l) => '<li>' + ic('check') + l + '</li>').join('') + '</ul><button class="btn ' + (x[3] ? 'btn-primary' : 'btn-ghost') + '" data-action="toast" data-msg="Adhésion ' + x[0] + ' : paiement simulé">Rejoindre</button></article>').join('') + '</div><p class="xs muted mt-8">Montants indicatifs, à définir avec la radio.</p></div></section>' +
      '<section class="section"><div class="container"><div class="grid-2"><div class="card card-pad"><p class="eyebrow">' + ic('users') + 'Bénévolat</p><h2 class="h3">Devenir bénévole</h2><p class="muted mt-8">Technique, animation, accueil, réseaux sociaux, événements : il y a une place pour vous.</p>' +
      '<div class="chips mt-16">' + ['Technique', 'Animation', 'Accueil', 'Réseaux sociaux', 'Événements'].map((x) => '<button class="chip" data-action="chip-toggle" aria-pressed="false">' + x + '</button>').join('') + '</div><button class="btn btn-primary mt-24" data-action="toast" data-msg="Candidature envoyée (simulation) : on vous rappelle vite !">Je me propose</button></div>' +
      '<div class="card card-pad" style="background:linear-gradient(150deg,#FDECEC,var(--surface) 60%)"><p class="eyebrow" style="color:var(--rouge)">' + ic('graduation') + 'Académie Gazelle</p><h2 class="h3">Des ateliers radio pour les 12-25 ans</h2>' +
      '<ul class="ic-list mt-16 small"><li>' + ic('mic') + ' Initiation au micro et à l’interview</li><li>' + ic('audio') + ' Montage et création de podcasts</li><li>' + ic('news') + ' Reportage dans son quartier</li></ul><p class="muted small mt-16">Le mercredi après-midi et pendant les vacances, au studio 3.</p>' +
      '<button class="btn btn-live mt-16" data-action="toast" data-msg="Pré-inscription envoyée (simulation)">S’inscrire à l’Académie</button></div></div></div></section>';
  }
  function annonceurs() {
    const formats = [['radio', 'Spots radio', 'Sur la 98 FM et les webradios, en français et en arabe.'], ['mic', 'Parrainage d’émission', 'Associez votre marque à une émission phare.'], ['monitor', 'Bannières & site', 'Formats display sur le site et l’application.'], ['podcast', 'Podcasts & réseaux', 'Mentions dans les podcasts et sur nos réseaux.']];
    return pageHero('megaphone', 'Annonceurs', 'Parlez à toute la communauté', 'Commerces, institutions, associations : touchez la communauté maghrébine de Marseille et sa diaspora, sur 4 antennes.') +
      '<section class="section-tight" style="padding-top:0"><div class="container"><div class="grid-4">' + [['XX XXX', 'auditeurs FM par semaine'], ['XX XXX', 'écoutes en ligne par mois'], ['XX %', 'd’auditeurs de moins de 35 ans'], ['XX', 'pays d’écoute']].map((s) => '<div class="card card-pad"><p style="font:900 38px/1 var(--font-display)">' + s[0] + '</p><p class="muted mt-8">' + s[1] + '</p><p class="xs" style="color:var(--safran-texte);font-weight:700;margin-top:4px">Chiffres à fournir</p></div>').join('') + '</div></div></section>' +
      '<section class="section"><div class="container">' + G.sectionHead('layers', 'Formats', 'Nos solutions', '', '<button class="btn btn-dark" data-action="toast" data-msg="Kit média (PDF) : document à fournir par la radio">' + ic('download') + 'Télécharger le kit média</button>') +
      '<div class="formats">' + formats.map((f) => '<article class="format"><span class="module-ic">' + ic(f[0]) + '</span><h3 class="h3">' + f[1] + '</h3><p class="muted small">' + f[2] + '</p></article>').join('') + '</div></div></section>' +
      '<section class="section section-alt" id="contact-pub"><div class="container"><div class="split"><div><p class="eyebrow">' + ic('mail') + 'Contact</p><h2 class="h2">Construisons votre campagne</h2><p class="lead">Notre équipe vous répond sous 48 h avec une proposition adaptée à votre budget.</p></div>' +
      '<form class="card card-pad form-grid" data-form="contact"><div class="field"><label for="a-s">Société ou association</label><input id="a-s" class="input" required></div><div class="field"><label for="a-n">Nom</label><input id="a-n" class="input" required></div>' +
      '<div class="field"><label for="a-e">E-mail</label><input id="a-e" class="input" type="email" required></div><div class="field"><label for="a-t">Téléphone</label><input id="a-t" class="input" type="tel"></div>' +
      '<div class="field full"><label for="a-b">Budget indicatif</label><select id="a-b" class="select"><option>Moins de 500 €</option><option>500 à 2 000 €</option><option>Plus de 2 000 €</option></select></div>' +
      '<div class="field full"><label for="a-m">Votre projet</label><textarea id="a-m" class="textarea"></textarea></div><div class="full"><button class="btn btn-primary btn-lg">' + ic('send') + 'Envoyer</button></div></form></div></div></section>';
  }
  function apropos() {
    const team = [].concat(D.HOSTS['98fm'].slice(0, 2), D.HOSTS.solidarite.slice(0, 2), D.HOSTS.musique.slice(0, 2), D.HOSTS.debats.slice(0, 2));
    const chOf = (n) => CH.find((c) => D.HOSTS[c.id].some((h) => h.n === n));
    return pageHero('info', 'À propos', 'Une radio, plusieurs voix, une même passion', 'Radio Gazelle, c’est la voix de la communauté maghrébine de Marseille : sur le 98 FM et sur 3 webradios thématiques.', '<p class="script" style="font-size:36px;color:var(--rouge);margin-top:12px;transform:rotate(-2deg);display:inline-block">Marseille, notre ville</p>') +
      '<section class="section-tight" style="padding-top:0"><div class="container"><div class="split"><div><h2 class="h3" style="margin-bottom:18px">Notre histoire</h2><ol class="history-tl">' +
      [['[Année de création]', 'Naissance de Radio Gazelle sur le 98 FM, à Marseille.'], ['[Date]', 'Les premières émissions en arabe, en darija et en tamazight.'], ['[Date]', 'Lancement des webradios Solidarité, Musique et Débats.'], ['Aujourd’hui', '4 antennes en direct, en même temps, depuis 4 studios.']].map((x) => '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>').join('') +
      '</ol><p class="xs muted">Dates et faits à fournir par la radio.</p></div><div class="values" style="grid-template-columns:1fr 1fr">' + [['Proximité', 'Les quartiers, les gens, la vie de tous les jours.'], ['Transmission', 'Les langues, la mémoire et la culture des parents.'], ['Solidarité', 'Rendre service, relayer l’entraide.'], ['Pluralité', 'Toutes les origines, toutes les générations.']].map((v) => '<div class="value"><b>' + v[0] + '</b><span class="muted small">' + v[1] + '</span></div>').join('') + '</div></div></div></section>' +
      '<section class="section section-alt"><div class="container">' + G.sectionHead('mic', 'L’équipe', 'Les voix de Radio Gazelle', '', '') + '<div class="hosts">' +
      team.map((h) => { const c = chOf(h.n); return '<article class="card host"><div class="arch" style="' + chStyle(c) + '"><span class="arch-initials">' + esc(initials(h.n)) + '</span>' + ic('mic', 'arch-mic') + '</div><b>' + esc(h.n) + '</b><span>' + esc(h.r) + '</span><span class="tag" style="' + chStyle(c) + '">' + esc(c.short) + '</span></article>'; }).join('') + '</div></div></section>' +
      '<section class="section"><div class="container">' + G.sectionHead('eye', 'Visite', 'Les 4 studios', 'Quatre studios vitrés autour d’une régie centrale : c’est ce qui permet de diffuser 4 directs en même temps.', '') +
      '<div class="studios-tour">' + CH.map((c) => '<article class="card studio-card">' + IC.studio(c) + G.plate(c) + '<p>' + esc(c.pitch) + '</p></article>').join('') + '</div></div></section>' +
      '<section class="section section-alt" id="antenne"><div class="container"><div class="split"><div><p class="eyebrow">' + ic('mic') + 'Passer à l’antenne</p><h2 class="h2">Votre voix compte</h2><p class="lead">Témoigner, proposer une émission, devenir chroniqueur : écrivez-nous.</p>' +
      '<div class="chips mt-16">' + ['Témoigner', 'Proposer une émission', 'Devenir chroniqueur', 'Inviter la radio'].map((x, i) => '<button class="chip" data-action="chip-toggle" aria-pressed="' + (i === 0) + '">' + x + '</button>').join('') + '</div></div>' +
      '<form class="card card-pad form-grid" data-form="contact"><div class="field"><label for="ap-n">Prénom et nom</label><input id="ap-n" class="input" required></div><div class="field"><label for="ap-t">Téléphone ou e-mail</label><input id="ap-t" class="input" required></div>' +
      '<div class="field full"><label for="ap-m">Votre idée</label><textarea id="ap-m" class="textarea" required></textarea></div><div class="full"><button class="btn btn-primary btn-lg">' + ic('send') + 'Envoyer</button></div></form></div></div></section>' +
      '<section class="section" id="contact"><div class="container"><div class="grid-3">' +
      '<div class="card card-pad"><h3 class="card-title">' + ic('pin') + ' Le studio</h3><p class="muted mt-8">[Adresse du studio]<br>130XX Marseille</p></div>' +
      '<div class="card card-pad"><h3 class="card-title">' + ic('phone') + ' Standard</h3><p class="muted mt-8">04 XX XX XX XX<br>Du lundi au vendredi, 9 h – 18 h</p></div>' +
      '<div class="card card-pad"><h3 class="card-title">' + ic('whatsapp') + ' WhatsApp & e-mail</h3><p class="muted mt-8">[Numéro WhatsApp]<br>[E-mail de la radio]</p></div></div></div></section>';
  }

  /* ---------- Design system ---------- */
  function designSystem() {
    const sw = (name, hex, use, txt) => '<div class="swatch"><div class="swatch-color" style="background:' + hex + ';color:' + (txt || '#fff') + '">Aa</div><div class="swatch-info"><b>' + name + '</b><code>' + hex + '</code><span class="xs muted">' + use + '</span></div></div>';
    const saveCh = S.ch, savePlay = S.playing;
    S.ch = 'musique'; S.playing = true;
    const stripActive = G.strip(chById('musique'));
    S.ch = '98fm'; S.playing = false;
    const stripIdle = G.strip(chById('debats'));
    S.ch = saveCh; S.playing = savePlay;
    const icons = ['play', 'pause', 'radio', 'mic', 'headphones', 'crescent', 'compass', 'calendar', 'clock', 'heart', 'bell', 'share', 'captions', 'video', 'timer', 'gauge', 'cast', 'whatsapp', 'ship', 'mosque', 'lantern', 'scale', 'handHeart', 'megaphone', 'music', 'podcast', 'globe', 'sun', 'wind', 'users', 'trophy', 'search'];
    const sec = (id, title, lead, body) => '<section class="ds-section" id="ds-' + id + '"><h2>' + title + '</h2><p>' + lead + '</p>' + body + '</section>';
    return pageHero('layers', 'Design system', 'Radio Gazelle · design system', 'Couleurs, typographies, motifs et composants de la maquette, avec leurs états.',
      '<div class="ds-nav">' + [['couleurs', 'Couleurs'], ['typo', 'Typographies'], ['motifs', 'Formes et motifs'], ['composants', 'Composants'], ['icones', 'Icônes']].map((x) => '<a class="chip" href="#/design-system" data-anchor="ds-' + x[0] + '">' + x[1] + '</a>').join('') + '</div>') +
      '<div class="container">' +
      sec('couleurs', 'Couleurs', 'Une couleur par antenne. Le vert porte les actions, le rouge porte le direct. Contrastes AA : blanc sur vert, bleu et rouge ; encre sur safran.',
        '<h3 class="field-label" style="margin-bottom:10px">Antennes</h3><div class="swatches">' + sw('Vert Gazelle · 98 FM', '#0F7A3D', 'Actions principales, Culture & Patrimoine') + sw('Bleu Méditerranée · Solidarité', '#1769AA', 'Social & Solidarité') + sw('Rouge Gazelle · Musique', '#D52B32', 'Direct, Musique & Jeunesse') + sw('Safran · Débats', '#E39B17', 'Texte encre dessus ; texte safran : #9A5B00', '#14211A') + '</div>' +
        '<h3 class="field-label" style="margin:22px 0 10px">Neutres</h3><div class="swatches">' + sw('Sable', '#FAF7F2', 'Fond', '#14211A') + sw('Blanc', '#FFFFFF', 'Cartes', '#14211A') + sw('Encre', '#14211A', 'Texte') + sw('Olive', '#5F6B64', 'Texte secondaire') + sw('Nuit Régie', '#0E1512', 'Régie, thème sombre') + sw('Bois', '#B9824A', 'Touches chaleureuses') + '</div>' +
        '<h3 class="field-label" style="margin:22px 0 10px">Vumètres et Ramadan</h3><div class="swatches">' + sw('VU vert', '#22C55E', 'Niveau normal', '#14211A') + sw('VU jaune', '#EAB308', 'Niveau fort', '#14211A') + sw('VU rouge', '#EF4444', 'Crête') + sw('Ramadan Nuit', '#0B1A2E', 'Fond Ramadan') + sw('Or', '#D4A84B', 'Accents Ramadan', '#14211A') + sw('Ivoire', '#F6EFD9', 'Fond clair Ramadan', '#14211A') + '</div>') +
      sec('typo', 'Typographies', 'Montserrat pour les titres, Inter pour le texte (chiffres tabulaires), Cairo et IBM Plex Sans Arabic pour l’arabe, Noto Sans Tifinagh, et Caveat Brush pour 1 ou 2 accroches par page.',
        '<div class="card card-pad">' + [['Montserrat 900 · Titre', '<span style="font:900 44px/1.05 var(--font-display);letter-spacing:-.03em">Une radio, plusieurs voix</span>'], ['Montserrat 800 · Sous-titre', '<span style="font:800 24px/1.2 var(--font-display)">La communauté en direct</span>'], ['Inter 400–600 · Texte', '<span style="font-size:17px">Vos droits, vos démarches : spécial retraite des chibanis, avec Maître Sonia Belkacem.</span>'], ['Inter · chiffres tabulaires', '<span class="tnum" style="font:700 28px/1 var(--font-text)">06:54 · 12:35 · 14:46</span>'], ['Cairo · titres arabes', '<span lang="ar" dir="rtl" style="font:800 30px/1.4 var(--font-ar-display)">إذاعة واحدة، أصوات متعددة</span>'], ['IBM Plex Sans Arabic · texte', '<span lang="ar" dir="rtl" style="font:400 18px/1.6 var(--font-ar)">حقوقكم وإجراءاتكم: خاص بتقاعد المهاجرين القدامى</span>'], ['Noto Sans Tifinagh', '<span lang="zgh" class="tif" style="font-size:30px">ⴰⵣⵓⵍ · ⴰⵙⴳⴳⴰⵙ ⴰⵎⴳⴳⴰⵣ</span>'], ['Caveat Brush · accroche', '<span class="script" style="font-size:40px;color:var(--rouge)">Marseille, notre ville</span>']].map((x) => '<div class="type-specimen"><span class="ds-label">' + x[0] + '</span><div>' + x[1] + '</div></div>').join('') + '</div>') +
      sec('motifs', 'Formes et motifs', 'Arches outrepassées comme masques, zellige en filigrane (4 à 6 %), vagues comme séparateurs, Notre-Dame-de-la-Garde au trait. Rayons de 16 à 24 px.',
        '<div class="ds-grid"><div class="ds-item"><h3>Arche (masque photo)</h3><div class="arch" style="width:120px;' + chStyle(chById('98fm')) + '"><span class="arch-initials">NB</span>' + ic('mic', 'arch-mic') + '</div></div>' +
        '<div class="ds-item"><h3>Zellige en filigrane</h3><div style="height:120px;border-radius:16px;background:var(--surface-2) var(--zellige-dark)"></div></div>' +
        '<div class="ds-item"><h3>Vagues (séparateur)</h3>' + IC.waves() + '</div><div class="ds-item"><h3>La Bonne Mère</h3><div style="color:var(--vert)">' + IC.ndg() + '</div></div>' +
        '<div class="ds-item"><h3>Plaques de studio</h3><div class="stack" style="gap:8px">' + CH.map(G.plate).join('') + '</div></div><div class="ds-item"><h3>Bonnette siglée</h3><div style="width:110px">' + IC.bonnette() + '</div></div></div>') +
      sec('composants', 'Composants', 'Chaque composant et ses états.',
        '<div class="ds-grid">' +
        '<div class="ds-item"><h3>Boutons</h3><div class="ds-row"><button class="btn btn-primary">Principal</button><button class="btn btn-live"><span class="live-dot"></span>Écouter le direct</button></div><div class="ds-row"><button class="btn btn-ghost">Secondaire</button><button class="btn btn-dark">Sombre</button><button class="btn btn-primary" disabled>Désactivé</button></div><div class="ds-row"><button class="btn btn-wa btn-sm">' + ic('whatsapp') + 'WhatsApp</button><button class="btn btn-ghost btn-sm">Petit</button></div></div>' +
        '<div class="ds-item"><h3>Bouton play</h3><div class="ds-row"><span class="ds-label">Lecture</span><button class="play-btn" aria-label="Exemple : lecture">' + ic('play', 'ic-play') + '</button><span class="ds-label">Pause</span><button class="play-btn" aria-label="Exemple : pause" style="' + chStyle(chById('musique')) + '">' + ic('pause') + '</button><span class="ds-label">Safran</span><button class="play-btn" aria-label="Exemple : lecture sur fond safran" style="' + chStyle(chById('debats')) + '">' + ic('play', 'ic-play') + '</button></div></div>' +
        '<div class="ds-item"><h3>Badge EN DIRECT</h3><div class="ds-row">' + G.badgeLive() + '<span class="badge-shift">Différé −12 min</span></div><div class="ds-red">' + G.badgeLive(true) + ' <span class="xs" style="color:#fff">sur fond rouge : inversé</span></div></div>' +
        '<div class="ds-item"><h3>Vumètre</h3><div class="ds-dark ds-row" style="height:110px;align-items:stretch">' + G.vu('l') + G.vu('r') + '<span class="ds-label" style="align-self:center;color:#A8B5AD">Animé (direct)</span></div><div class="ds-dark ds-row is-paused-anim" style="height:80px;align-items:stretch">' + G.vu('l') + G.vu('r') + '<span class="ds-label" style="align-self:center;color:#A8B5AD">Figé (mouvement réduit)</span></div></div>' +
        '<div class="ds-item" style="grid-column:span 2"><h3>Tranche de régie : active / au repos</h3><div class="ds-dark" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">' + stripActive + stripIdle + '</div></div>' +
        '<div class="ds-item"><h3>Carte émission</h3><article class="card show-card" style="' + chStyle(chById('solidarite')) + '">' + G.ph(chById('solidarite'), null, '', 'Pratique') + '<span class="tag">Solidarité</span><h3>Vos droits, vos démarches</h3><p class="show-when">' + ic('clock') + '13:00 – 14:00 · avec Karim Haddad</p></article></div>' +
        '<div class="ds-item"><h3>Carte podcast</h3>' + G.podCard(D.PODCASTS[0]) + '</div>' +
        '<div class="ds-item"><h3>Widget prière</h3><div class="ds-row">' + G.prayerPill() + '</div><ol class="pt-list" style="grid-template-columns:repeat(3,1fr);background:#0F7A3D;padding:10px;border-radius:18px;color:#fff;list-style:none">' + G.ptItems().split('</li>').slice(2, 5).join('</li>') + '</li></ol><span class="ds-label">États : passée · prochaine (compte à rebours) · à venir</span></div>' +
        '<div class="ds-item"><h3>Dédicace</h3>' + G.dediCard(D.DEDICACES[0]) + G.dediCard(D.DEDICACES[1]) + '</div>' +
        '<div class="ds-item"><h3>Puces, interrupteur, onglets</h3><div class="chips"><button class="chip" aria-pressed="true">Actif</button><button class="chip" aria-pressed="false">Inactif</button><button class="chip" style="' + chStyle(chById('musique')) + '" aria-pressed="false"><span class="dot"></span>Musique</button></div>' +
        G.switchBtn('noop', true, 'Adhan activé') + G.switchBtn('noop', false, 'Notifications') + '<div class="segmented"><button aria-pressed="true">Auto</button><button aria-pressed="false">HD</button><button aria-pressed="false">Économie</button></div></div>' +
        '<div class="ds-item"><h3>Champs</h3><div class="field"><label for="ds-i">Prénom</label><input id="ds-i" class="input" placeholder="Samia"></div><div class="field"><label for="ds-s">Antenne</label><select id="ds-s" class="select"><option>Gazelle 98 FM</option></select></div></div>' +
        '<div class="ds-item" style="grid-column:1/-1"><h3>Mini-lecteur</h3><div class="ds-mini">' + G.mini() + '</div></div>' +
        '</div>') +
      sec('icones', 'Icônes', 'Icônes au trait 1,75 px (grille 24). Les flèches se retournent en arabe.', '<div class="icon-grid">' + icons.map((n) => '<div class="icon-cell">' + ic(n) + n + '</div>').join('') + '</div>') +
      '</div>';
  }

  Object.assign(G, { pageHero, programmes, pgDesktop, pgMobile, showDetail, priere, perPrayer, calendarPrint, arrMap, arrPanel, dediForm, vocalStudio, communaute, comAgenda, quizOpts,
    podcasts, podResults, episode, episodeBody, transcriptHtml, chaptersHtml, bled, soutenir, donCard, donRecap, annonceurs, apropos, designSystem, podTheme });
})(window.GZ);

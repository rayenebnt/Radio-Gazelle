/* Composants partagés : logo, étiquettes d'antenne, cartes des 4 directs, bandeau prière, cartes, coque du site. */
(function (G) {
  'use strict';
  const { t, L, esc, nf, isAr, hhmm, clock, dur, initials, arrLabel, S, secOfDay, dateLong, hijri,
    PRAYERS, times, nextPrayer, currentPrayer, CH, chById, chStyle, chName, chShort, chTheme, liveShow, heardShow,
    progress, showTitle, showDesc, hostLine, nowPlaying, totalListeners, TICKER } = G;
  const IC = window.GZIcons, ic = IC.ic;

  const playIcon = (on) => (on ? ic('pause') : ic('play', 'ic-play'));
  const badgeLive = (onDark) => '<span class="badge-live' + (onDark ? ' on-dark' : '') + '"><span class="bl-txt">' + t('En direct') + '</span></span>';
  /* Petit égaliseur animé (direct en lecture) */
  const eq = () => '<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
  const CH_ICON = { '98fm': 'radio', solidarite: 'handHeart', musique: 'music', debats: 'megaphone' };
  const route = () => (location.hash.replace(/^#\/?/, '').split('/')[0] || '');

  function logo() {
    return '<a class="logo" href="#/" aria-label="Radio Gazelle 98 FM Marseille — ' + esc(t('Accueil')) + '">' + IC.logoMark() +
      '<span class="logo-word" lang="fr" dir="ltr"><b>Radio Gazelle</b>' +
      (isAr() ? '<small class="ar" lang="ar" dir="rtl">98 إف إم<span class="lw-more"> · مرسيليا</span></small>' : '<small>98 FM<span class="lw-more"> · Marseille</span></small>') + '</span></a>';
  }
  /* Étiquette d'antenne : pastille de couleur, nom et, au besoin, thème */
  function chLabel(c, sub) {
    return '<span class="ch-label" style="' + chStyle(c) + '"><b>' + esc(chName(c)) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</span>';
  }
  /* Avatar rond (initiales) en attendant les portraits ; note de musique pour la programmation musicale */
  function avatar(c, name, cls) {
    const music = /^Programmation/.test(name || '');
    return '<span class="avatar' + (cls ? ' ' + cls : '') + '" style="' + chStyle(c) + '" aria-hidden="true">' + (music ? ic('music') : esc(initials(name))) + '</span>';
  }
  function npParts(np) {
    if (!np) return null;
    if (isAr() && np.ar) { const p = np.ar.split(' — '); return { a: p[0], t: p[1] || '' }; }
    return { a: np.a, t: np.t };
  }
  function listenLabel(c) {
    const on = S.ch === c.id && S.playing;
    return (on ? t('Mettre en pause') : t('Écouter')) + ' ' + chName(c);
  }

  /* ---------- Les 4 directs : un tableau sobre ---------- */
  function liveNp(c, sh) {
    const np = npParts(nowPlaying(c.id));
    return np
      ? '<p class="live-np">' + ic('music') + '<span><b>' + esc(np.a) + '</b> — ' + esc(np.t) + '</span></p>'
      : '<p class="live-np">' + ic('mic') + '<span>' + esc(showDesc(sh)) + '</span></p>';
  }
  function liveCard(c) {
    const sh = liveShow(c.id), active = c.id === S.ch, on = active && S.playing;
    return '<article class="live-card' + (active ? ' is-active' : '') + '" data-tilt style="' + chStyle(c) + '" aria-label="' + esc(chName(c)) + '">' + chLabel(c) +
      '<button class="round-btn' + (on ? ' is-on' : '') + '" data-action="play" data-ch="' + c.id + '" aria-label="' + esc(listenLabel(c)) + '">' + playIcon(on) + '</button>' +
      '<h3>' + esc(showTitle(sh)) + '</h3><p class="live-host">' + esc(hostLine(sh)) + '</p>' + liveNp(c, sh) +
      '<div class="live-prog"><div class="progress" aria-hidden="true"><i data-progress="' + c.id + '" style="transform:scaleX(' + (progress(sh) / 100).toFixed(4) + ')"></i></div>' +
      '<p class="live-times"><span>' + sh.s + '</span><span>' + sh.e + '</span></p></div>' +
      '<div class="live-foot"><span class="listen-count">' + ic('headphones') + '<b data-listeners="' + c.id + '">' + nf(S.listeners[c.id]) + '</b> ' + t('à l’écoute') + '</span>' +
      (on ? '<span class="live-onair">' + eq() + t('En écoute') + '</span>' : badgeLive()) + '</div></article>';
  }
  function regie() {
    return '<div class="lives" data-block="regie"><div class="lives-grid">' + CH.map(liveCard).join('') + '</div>' +
      '<div class="lives-foot"><span>' + t('Au total') + ' <b data-total>' + nf(totalListeners()) + '</b> ' + t('auditeurs en ce moment') + '</span>' +
      '<span class="keys"><span class="kbd">1</span><span class="kbd">2</span><span class="kbd">3</span><span class="kbd">4</span> ' + t('changer d’antenne') + ' · <span class="kbd">' + t('Espace') + '</span> ' + t('lecture / pause') + '</span></div></div>';
  }

  /* ---------- Bandeau Prière ---------- */
  function ptItems(withAr) {
    const T = times(), np = nextPrayer(), cur = currentPrayer(), s = secOfDay();
    return PRAYERS.map((p) => {
      const isCur = cur === p.k, next = !np.tomorrow && np.k === p.k, past = T[p.k] * 60 <= s && !isCur;
      const main = isAr() ? p.ar : p.fr, sub = isAr() ? p.fr : p.ar;
      return '<li class="pt' + (past ? ' is-past' : '') + (next ? ' is-next' : '') + (isCur ? ' is-now' : '') + (p.k === 'sunrise' ? ' is-sunrise' : '') + '">' +
        '<span class="pt-name">' + main + '</span>' + (withAr !== false ? '<span class="pt-ar"' + (isAr() ? ' lang="fr"' : ' lang="ar"') + '>' + sub + '</span>' : '') +
        '<span class="pt-time">' + hhmm(T[p.k]) + '</span>' +
        (next ? '<span class="pt-in" data-np-in>' + t('dans') + ' ' + dur(np.in) + '</span>' : '') +
        (isCur ? '<span class="pt-in">' + t('Maintenant') + '</span>' : '') + '</li>';
    }).join('');
  }
  function methodLine() {
    return S.method === 'uoif' && !S.adjust ? t('Méthode : UOIF 12° · modifiable') : t('Méthode') + ' : ' + G.P.METHODS[S.method].label + (S.adjust ? ' · ' + (S.adjust > 0 ? '+' : '') + S.adjust + ' min' : '');
  }
  function adhanSwitch(extraCls) {
    return '<button class="switch' + (extraCls ? ' ' + extraCls : '') + '" role="switch" aria-checked="' + S.adhanOn + '" data-action="adhan-toggle"><span class="switch-track"><span class="switch-thumb"></span></span><span>' + t('Adhan sur le site') + '</span></button>';
  }
  function prayerBand() {
    const np = nextPrayer();
    return '<div class="prayer-band" data-block="prayerband">' +
      '<div class="pb-next"><span class="pb-label">' + t('Prochaine prière') + (np.tomorrow ? ' · ' + t('demain') : '') + '</span>' +
      '<strong data-np-name>' + G.pName(np.k) + ' ' + hhmm(np.at) + '</strong><span class="pb-in" data-np-in>' + t('dans') + ' ' + dur(np.in) + '</span></div>' +
      '<ol class="pt-list" aria-label="' + esc(t('Horaires de prière') + ' · ' + t('Marseille') + ' · ' + dateLong()) + '">' + ptItems() + '</ol>' +
      '<div class="pb-side">' + adhanSwitch() +
      '<div class="pb-links"><a href="#/priere" data-anchor="qibla">' + ic('compass') + t('Qibla') + '</a><a href="#/priere" data-anchor="calendrier">' + ic('calendar') + t('Calendrier du mois') + '</a></div>' +
      '<p class="pb-meta">' + esc(hijri()) + ' · ' + esc(methodLine()) + '</p></div></div>';
  }
  function prayerPill(compact) {
    const np = nextPrayer();
    return '<a class="prayer-pill" href="#/priere" data-pill aria-label="' + esc(t('Prochaine prière') + ' : ' + G.pName(np.k) + ' ' + hhmm(np.at)) + '">' +
      '<span data-np-name>' + G.pName(np.k) + ' ' + hhmm(np.at) + '</span>' + (compact ? '' : '<span class="pp-in" data-np-in>· ' + t('dans') + ' ' + dur(np.in) + '</span>') + '</a>';
  }

  /* ---------- Cartes ---------- */
  function sectionHead(icon, eyebrow, title, lead, right, id) {
    return '<div class="section-head"><div>' + (eyebrow ? '<p class="eyebrow">' + esc(eyebrow) + '</p>' : '') + '<h2 class="h2"' + (id ? ' id="' + id + '"' : '') + '>' + title + '</h2>' +
      (lead ? '<p class="lead">' + lead + '</p>' : '') + '</div>' + (right || '') + '</div>';
  }
  function tag(c) { return '<span class="tag" style="' + chStyle(c) + '">' + esc(chShort(c)) + '</span>'; }
  function ph(c, icon, cls, label) {
    return '<div class="ph' + (cls ? ' ' + cls : '') + '" style="' + chStyle(c) + '">' + ic(icon || CH_ICON[c.id], 'ph-ic') + (label ? '<span class="ph-label">' + esc(label) + '</span>' : '') + '</div>';
  }
  function podTitle(p) { return isAr() && p.t_ar ? p.t_ar : p.t; }
  function podCard(p) {
    const c = chById(p.ch);
    return '<article class="card pod-card card-link stretch" data-tilt style="' + chStyle(c) + '">' +
      '<div class="cover pod-cover"><span class="pod-dur">' + p.dur + ' ' + t('min') + '</span><span class="pod-cover-title">' + esc(isAr() ? chName(c) : p.show) + '</span>' +
      '<button class="play-btn" data-action="ep-play-card" data-id="' + p.id + '" aria-label="' + esc(t('Écouter') + ' : ' + podTitle(p)) + '">' + ic('play', 'ic-play') + '</button></div>' +
      '<div class="pod-body">' + (isAr() ? '' : '<span class="ch-label pod-show" style="' + chStyle(c) + '"><b>' + esc(chShort(c)) + '</b></span>') +
      '<h3><a href="#/podcasts/' + p.id + '">' + esc(podTitle(p)) + '</a></h3>' +
      '<p class="pod-meta"><span>' + p.dur + ' ' + t('min') + '</span><span aria-hidden="true">·</span><span>' + p.chap.length + ' ' + t('chapitres') + '</span><span aria-hidden="true">·</span><span>' + esc(G.dateTag(p.date)) + '</span></p></div></article>';
  }
  function eventCard(e) {
    return '<article class="card event" data-tilt><div class="event-top"><div class="date-block"><b>' + esc(e.day) + '</b><span>' + esc(L(e, 'mon')) + '</span></div>' +
      '<div class="row" style="gap:6px;justify-content:flex-end">' + (e.free ? '<span class="badge badge-ok">' + t('Gratuit') + '</span>' : '') + '<span class="badge">' + esc(t(e.type)) + '</span></div></div>' +
      '<h3>' + esc(L(e, 't')) + '</h3><div class="event-info"><span>' + ic('calendar') + esc(L(e, 'wd')) + ' · ' + esc(e.time) + '</span><span>' + ic('pin') + esc(L(e, 'place')) + ' (' + esc(arrLabel(e.arr)) + ')</span></div></article>';
  }
  function agoText(a) { return isAr() ? 'منذ ' + String(a).replace('min', 'د') : t('il y a') + ' ' + a; }
  function dediCard(d) {
    return '<article class="dedi' + (d.isNew ? ' is-new' : '') + '"><p class="dedi-head"><b>' + esc(L(d, 'n')) + '</b><span>(' + esc(L(d, 'p')) + ')</span><span>' + esc(L(d, 'to')) + '</span></p>' +
      '<p class="dedi-msg">« ' + esc(L(d, 'm')) + ' »</p><p class="dedi-foot"><span>' + esc(d.ago === 'now' ? t('à l’instant') : agoText(d.ago)) + '</span>' +
      (d.read ? '<span class="read-badge">' + ic('checkCircle') + t('Lue à l’antenne') + '</span>' : '<span class="wait-badge">' + ic('clock') + t('Bientôt à l’antenne') + '</span>') + '</p></article>';
  }
  /* Sondage générique. opts : { always: résultats visibles avant le vote, color } */
  function poll(key, q, options, votes, opts) {
    opts = opts || {};
    const mine = S.votes[key], show = mine != null || opts.always;
    const total = votes.reduce((a, b) => a + b, 0);
    return '<div class="poll" data-block="poll" data-arg="' + key + '"' + (opts.color ? ' style="--pc:' + opts.color + '"' : '') + '>' +
      (q ? '<p class="poll-q">' + esc(q) + '</p>' : '') + '<div class="poll-opts" role="group" aria-label="' + esc(q || '') + '">' +
      options.map((o, i) => {
        const pct = total ? Math.round(votes[i] / total * 100) : 0;
        return '<button class="poll-opt' + (mine === i ? ' is-mine' : '') + '" data-action="vote" data-key="' + key + '" data-i="' + i + '"' + (mine != null ? ' disabled aria-pressed="' + (mine === i) + '"' : '') + '>' +
          '<span class="bar" data-w="' + (show ? pct : 0) + '%"></span><span>' + esc(o) + (mine === i ? ' ' + ic('check') : '') + '</span>' +
          (show ? '<span class="poll-pct" data-pct="' + key + '-' + i + '">' + pct + ' %</span>' : '') + '</button>';
      }).join('') + '</div>' +
      '<p class="poll-total"><span data-ptotal="' + key + '">' + nf(total) + '</span> ' + t('votes') + (mine != null ? ' · ' + t('Merci pour votre vote !') : '') + '</p></div>';
  }
  function switchBtn(action, on, label, extra) {
    return '<button class="switch" role="switch" aria-checked="' + !!on + '" data-action="' + action + '"' + (extra || '') + '><span class="switch-track"><span class="switch-thumb"></span></span><span>' + label + '</span></button>';
  }

  /* ---------- Coque : barre utilitaire, header, fil, onglets, mini-lecteur, footer ---------- */
  function langSwitch() {
    return '<div class="lang-switch" role="group" aria-label="Langue · اللغة · ⵜⵓⵜⵍⴰⵢⵜ">' +
      '<button data-action="lang" data-l="fr" aria-pressed="' + (S.lang === 'fr') + '" lang="fr">FR</button>' +
      '<button class="l-ar" data-action="lang" data-l="ar" aria-pressed="' + (S.lang === 'ar') + '" lang="ar" aria-label="العربية">ع</button>' +
      '<button class="l-zgh" data-action="lang" data-l="zgh" aria-pressed="' + (S.lang === 'zgh') + '" lang="zgh" aria-label="Tamazight">ⵣ</button></div>';
  }
  function ramadanCounters() {
    const T = times(), s = secOfDay();
    const iftar = T.maghrib * 60 - s, imsak = (T.fajr - 10) * 60 - s;
    const T2 = times(1);
    const imsakIn = imsak > 0 ? imsak : 86400 - s + (T2.fajr - 10) * 60;
    return '<span class="ramadan-counters" data-block="ramcounters"><span class="rc">' + ic('utensils') + t('Iftar') + ' <b>' + hhmm(T.maghrib) + '</b> · <span data-iftar-in>' + (iftar > 0 ? t('dans') + ' ' + dur(iftar) : t('C’est l’heure !')) + '</span></span>' +
      '<span class="rc">' + ic('moon') + t('Imsak') + ' <b>' + hhmm(T.fajr - 10) + '</b> · <span data-imsak-in>' + t('dans') + ' ' + dur(imsakIn) + '</span></span></span>';
  }
  function utility() {
    return '<div class="utility"><div class="container"><div class="utility-group">' +
      (S.season === 'ramadan' ? ramadanCounters() : prayerPill()) +
      '<span class="utility-sep util-hide-md"></span><span class="util-item util-hide-md"><span data-date-short>' + esc(G.dateShort()) + '</span> · ' + esc(hijri()) + '</span>' +
      '<span class="util-item util-hide-md">' + ic('wind') + '12 °C · ' + t('Mistral') + '</span></div>' +
      '<div class="utility-group"><button class="util-btn" data-action="search-open">' + ic('search') + '<span>' + t('Rechercher') + '</span></button>' + langSwitch() +
      '<button class="util-btn" data-action="facile-on"><span class="aa">Aa+</span><span>' + t('Mode facile') + '</span></button>' +
      '<a class="util-btn util-support" href="#/soutenir"' + (route() === 'soutenir' ? ' aria-current="page"' : '') + '>' + ic('heart') + '<span>' + t('Soutenir') + '</span></a></div></div></div>';
  }
  const NAV = [['direct', 'Direct'], ['programmes', 'Programmes'], ['podcasts', 'Podcasts'], ['priere', 'Prière'], ['communaute', 'Communauté'], ['marseille-maghreb', 'Marseille & Maghreb']];
  function navCurrent(key) {
    const r = route();
    return r === key || (key === 'direct' && r === 'chaine');
  }
  function header() {
    const c = chById(S.ch);
    const listen = S.playing
      ? '<button class="btn btn-primary header-listen" data-action="open-player">' + eq() + '<span>' + t('En écoute') + ' · ' + esc(chShort(c)) + '</span></button>'
      : '<button class="btn btn-primary header-listen" data-action="listen-last"><span class="live-dot"></span><span>' + t('Écouter le direct') + '</span></button>';
    const nextLang = S.lang === 'fr' ? 'ar' : S.lang === 'ar' ? 'zgh' : 'fr';
    return '<header class="site-header"><div class="container header-row">' + logo() +
      '<nav class="main-nav" aria-label="' + t('Navigation principale') + '"><ul>' +
      NAV.map((n) => '<li><a href="#/' + n[0] + '"' + (navCurrent(n[0]) ? ' aria-current="page"' : '') + '>' + t(n[1]) + '</a></li>').join('') + '</ul></nav>' +
      '<div class="header-actions"><div class="header-compact">' + prayerPill(true) +
      '<button class="lang-btn-m" data-action="lang" data-l="' + nextLang + '" aria-label="Langue · اللغة">' + (S.lang === 'fr' ? '<span lang="ar" style="font-family:var(--font-ar-display);font-size:17px">ع</span>' : S.lang === 'ar' ? '<span lang="zgh" class="tif">ⵣ</span>' : 'FR') + '</button></div>' +
      listen + '<button class="icon-btn menu-btn" data-action="menu-open" aria-label="' + t('Menu') + '">' + ic('menu') + '</button></div></div></header>';
  }
  function tickerList() { return (S.tickerExtra || []).concat(TICKER); }
  function tickerMsg(x, cls) {
    return '<p class="ticker-msg' + (cls ? ' ' + cls : '') + '"><span class="ticker-cat' + (x.c === 'Flash' ? ' is-flash' : '') + '">' + esc(isAr() ? x.ar : x.c) + '</span>' +
      '<span class="ticker-text">' + esc(isAr() ? x.a : x.fr) + '</span></p>';
  }
  function ticker() {
    const list = tickerList(), x = list[(S.tickIdx || 0) % list.length];
    return '<div class="ticker' + (S.tickerPaused ? ' is-paused' : '') + '" role="region" aria-label="' + t('Le fil Gazelle') + '"><div class="container"><div class="ticker-bar">' +
      '<span class="ticker-label">' + ic('radio') + t('Le fil Gazelle') + '</span>' +
      '<div class="ticker-stage" data-ticker-stage>' + tickerMsg(x) + '</div>' +
      '<button class="ticker-btn ticker-next" data-action="ticker-next" aria-label="' + t('Message suivant') + '">' + ic('chevronRight', 'flip-rtl') + '</button>' +
      '<button class="ticker-btn ticker-pause" data-action="ticker-pause" aria-pressed="' + S.tickerPaused + '" aria-label="' + (S.tickerPaused ? t('Relancer le fil') : t('Mettre le fil en pause')) + '">' + ic(S.tickerPaused ? 'play' : 'pause') + '</button>' +
      '</div></div></div>';
  }
  function tabbar() {
    const items = [['direct', 'Direct', 'radio'], ['programmes', 'Programmes', 'calendar'], ['priere', 'Prière', 'crescent'], ['communaute', 'Communauté', 'users']];
    return '<nav class="tabbar" aria-label="' + t('Navigation mobile') + '"><ul>' +
      items.map((n) => '<li><a href="#/' + n[0] + '"' + (navCurrent(n[0]) ? ' aria-current="page"' : '') + '>' + ic(n[2]) + '<span>' + t(n[1]) + '</span></a></li>').join('') +
      '<li><button data-action="menu-open">' + ic('more') + '<span>' + t('Plus') + '</span></button></li></ul></nav>';
  }
  function miniLine2(c) {
    const sh = heardShow(c.id), np = S.shift ? null : npParts(nowPlaying(c.id));
    return np ? '<b>' + esc(np.a) + '</b> – ' + esc(np.t) + ' <span class="mini-hide-sm">· ' + esc(showTitle(sh)) + '</span>' : '<b>' + esc(showTitle(sh)) + '</b> · ' + esc(hostLine(sh));
  }
  function mini() {
    const c = chById(S.ch);
    return '<div class="mini' + (S.playing ? ' is-playing' : '') + '" style="' + chStyle(c) + '" role="region" aria-label="' + t('Lecteur') + '" data-swipe="zap">' +
      '<div class="container"><button class="mini-thumb cover" data-action="open-player" aria-label="' + esc(t('Agrandir') + ' — ' + chName(c)) + '">' + IC.logoMark() + '</button>' +
      '<div class="mini-info"><div class="mini-line1"><span class="mini-ch">' + esc(chName(c)) + '</span>' +
      (S.shift ? '<span class="badge-shift">' + t('Différé') + ' −' + esc(dur(S.shift)) + '</span>' : badgeLive()) +
      (S.ducked ? '<span class="badge-shift">' + ic('crescent') + ' ' + t('Adhan') + '</span>' : '') + '</div>' +
      '<div class="mini-line2" data-mini-line2>' + miniLine2(c) + '</div></div>' + eq() +
      '<button class="play-btn mini-play" data-action="toggle-play" aria-label="' + (S.playing ? t('Pause') : t('Lecture')) + '">' + playIcon(S.playing) + '</button>' +
      '<div class="zap" role="group" aria-label="' + t('Choisir une antenne') + '">' + CH.map((x, i) => '<button style="' + chStyle(x) + '" data-action="zap" data-ch="' + x.id + '" aria-pressed="' + (x.id === S.ch) + '" aria-label="' + esc(chName(x)) + ' (' + (i + 1) + ')" title="' + esc(chName(x)) + ' · ' + (i + 1) + '">' + esc(chShort(x)) + '</button>').join('') + '</div>' +
      '<div class="mini-vol"><button class="icon-btn" data-action="mute" aria-label="' + t('Volume') + '">' + ic('volume') + '</button>' +
      '<input type="range" class="range" min="0" max="100" value="' + (S.muted ? 0 : S.volume) + '" data-input="volume" aria-label="' + t('Volume') + '" style="--val:' + (S.muted ? 0 : S.volume) + '%"></div>' +
      '<div class="mini-actions"><button class="mini-text-btn" data-action="open-dedicace">' + ic('heart') + '<span>' + t('Dédicace') + '</span></button>' +
      '<button class="icon-btn" data-action="open-player" aria-label="' + t('Agrandir') + '">' + ic('chevronUp') + '</button></div></div></div>';
  }
  function footer() {
    const r = isAr();
    return '<footer class="site-footer"><div class="container footer-main">' +
      '<div class="footer-brand">' + logo() + '<p class="footer-tagline">' + t('Les voix de Marseille et du Maghreb, en direct sur quatre antennes.') + '</p>' +
      '<p class="freq"><b>98</b><span>FM · ' + t('Marseille') + '</span></p></div>' +
      '<div class="footer-col"><h3>' + t('Écouter') + '</h3><ul>' + CH.map((c) => '<li><a href="#/chaine/' + c.id + '" style="' + chStyle(c) + '"><span class="dot"></span>' + esc(chName(c)) + '</a></li>').join('') +
      '<li><a href="#/podcasts">' + t('Podcasts') + '</a></li></ul></div>' +
      '<div class="footer-col"><h3>' + t('La radio') + '</h3><ul><li><a href="#/a-propos">' + t('À propos') + '</a></li><li><a href="#/programmes">' + t('Programmes') + '</a></li>' +
      '<li><a href="#/a-propos" data-anchor="antenne">' + t('Passer à l’antenne') + '</a></li><li><a href="#/annonceurs">' + t('Annonceurs') + '</a></li><li><a href="#/soutenir">' + t('Soutenir') + '</a></li><li><a href="#/design-system">' + t('Design system') + '</a></li></ul></div>' +
      '<div class="footer-col"><h3>' + t('Contact') + '</h3><ul><li><a href="#/a-propos" data-anchor="contact">' + ic('pin') + (r ? '[عنوان الاستوديو]، مرسيليا' : '[Adresse du studio], Marseille') + '</a></li>' +
      '<li><a href="#/a-propos" data-anchor="contact">' + ic('phone') + '04 XX XX XX XX</a></li><li><a href="#" data-action="toast" data-msg="WhatsApp : lien simulé dans la maquette">' + ic('whatsapp') + t('WhatsApp du studio') + '</a></li></ul>' +
      '<h3 style="margin-top:22px">' + t('Réseaux') + '</h3><div class="socials">' + ['instagram', 'tiktok', 'facebook', 'youtube', 'whatsapp'].map((s) => '<a href="#" data-action="toast" data-msg="Réseau social : lien simulé dans la maquette" aria-label="' + s + '">' + ic(s) + '</a>').join('') + '</div>' +
      '<h3 style="margin-top:22px">' + t('Newsletter') + '</h3><p class="xs">' + t('Le programme de la semaine, les nouveaux podcasts et les événements.') + '</p>' +
      '<form class="newsletter" data-form="newsletter"><label class="visually-hidden" for="nl-mail">' + t('Votre e-mail') + '</label><input id="nl-mail" class="input" type="email" placeholder="' + t('Votre e-mail') + '" required><button class="btn btn-primary">' + t('S’inscrire') + '</button></form></div></div>' +
      '<div class="footer-bottom"><div class="container"><span>' + (r ? '© 2026 راديو غزالة · 98 إف إم مرسيليا' : '© 2026 Radio Gazelle · 98 FM Marseille') + '</span><nav aria-label="' + t('Informations légales') + '">' +
      ['Mentions légales', 'Données personnelles', 'Cookies'].map((x) => '<a href="#" data-action="toast" data-msg="Page légale : à rédiger avec la radio">' + t(x) + '</a>').join('') +
      '<span>' + t('Maquette — contenus fictifs') + '</span></nav>' +
      '<p class="footer-credits" lang="fr" dir="ltr">Photos provisoires (Wikimedia Commons, licence CC BY-SA 3.0) : « Marseille Vieux Port Night », Benh LIEU SONG ; « Basilique Notre-Dame de la Garde », José Luiz. À remplacer par les photos de la radio.</p></div></div></footer>';
  }

  Object.assign(G, {
    ic, IC, playIcon, badgeLive, eq, CH_ICON, route, logo, chLabel, avatar, npParts, liveCard, regie,
    ptItems, methodLine, adhanSwitch, prayerBand, prayerPill, sectionHead, tag, ph, podTitle, podCard, eventCard, agoText, dediCard,
    poll, switchBtn, langSwitch, ramadanCounters, utility, header, ticker, tickerList, tickerMsg, tabbar, mini, miniLine2, footer, listenLabel
  });
})(window.GZ);

/* Surcouches : lecteur plein écran, adhan, fenêtres, tiroirs, recherche, toasts, Mode Facile, panneau de démo. */
(function (G) {
  'use strict';
  const { D, t, L, esc, nf, isAr, hhmm, clock, dur, initials, S, secOfDay, minOfDay, nowAbs, dateLong, times, nextPrayer, PR,
    pName, CH, chById, chStyle, chName, chShort, chTheme, liveShow, heardShow, nextShow, showTitle, showDesc, hostLine,
    nowPlaying, toMin, IC, ic } = G;

  /* Exécute fn avec une langue d'interface temporaire (pages encore en français en mode arabe) */
  function withLang(l, fn) {
    const prev = G.I.getLang();
    if (prev === l) return fn();
    G.I.setLang(l);
    try { return fn(); } finally { G.I.setLang(prev); }
  }
  const frWrap = (html) => (isAr() ? '<div lang="fr" dir="ltr" data-fr-only>' + html + '</div>' : html);

  /* ======================= Lecteur plein écran ======================= */
  const MAX_SHIFT = 7200;
  function shiftStatus() {
    if (!S.shift) return t('Vous êtes en direct');
    return t('Différé de') + ' ' + dur(S.shift) + ' · ' + t('vous écoutez ce qui passait à') + ' ' + clock(secOfDay() - S.shift).slice(0, 5);
  }
  function fpVisual(c) {
    const inner = S.cam
      ? '<div class="fp-cam"><span class="fp-cam-ic">' + ic('video') + '</span><span class="fp-cam-note">' + t('Caméra studio') + ' · ' + t('Studio') + ' ' + c.studio + '</span>' +
        '<span class="cam-info" dir="ltr"><span class="rec"></span>' + t('Studio') + ' ' + c.studio + ' · CAM 2 · <span data-clock>' + clock(secOfDay()) + '</span></span></div>'
      : '<div class="cover fp-cover"><div class="fp-waves" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' + IC.logoMark() + '<span class="fp-cover-ch">' + esc(chName(c)) + '</span><span class="fp-cover-theme">' + esc(chTheme(c)) + '</span></div>';
    return '<div class="fp-visual' + (S.cam ? ' is-cam' : '') + '" data-swipe="zap">' + inner +
      (S.shift ? '<span class="badge-shift">' + t('Différé') + ' −' + esc(dur(S.shift)) + '</span>' : G.badgeLive(true)) +
      '<span class="swipe-hint">' + ic('chevronLeft', 'flip-rtl') + t('Glissez pour changer d’antenne') + ic('chevronRight', 'flip-rtl') + '</span></div>';
  }
  function fpShow(c) {
    const sh = heardShow(c.id), raw = S.shift ? null : nowPlaying(c.id), np = G.npParts(raw);
    return '<div class="fp-show"><h2 id="fp-title">' + esc(showTitle(sh)) + '</h2><p class="fp-show-meta"><b>' + esc(hostLine(sh)) + '</b><span class="tnum">' + sh.s + ' – ' + sh.e + '</span>' +
      '<span>' + ic('headphones') + ' <b data-listeners="' + c.id + '">' + nf(S.listeners[c.id]) + '</b> ' + t('à l’écoute') + '</span></p></div>' +
      (np
        ? '<div class="fp-np"><span class="np-cover">' + ic('music') + '</span><div><span class="np-label">' + t('Titre en cours') + '</span><b>' + esc(np.a) + '</b><span>' + esc(np.t) + '</span></div></div>' +
          '<div class="fp-prev" aria-label="' + t('Titres précédents') + '">' + raw.prev.map((p) => '<span><time>' + p[0] + '</time>' + esc(p[1]) + ' — ' + esc(p[2]) + '</span>').join('') + '</div>'
        : '<div class="fp-np"><span class="np-cover">' + ic('mic') + '</span><div><span class="np-label">' + t('Au micro') + '</span><b>' + esc(showDesc(sh)) + '</b></div></div>');
  }
  function fpControls() {
    const val = MAX_SHIFT - S.shift;
    return '<div class="fp-controls" data-block="fpcontrols">' +
      '<div class="fp-row"><button class="icon-btn" data-action="ts-rel" data-v="30" aria-label="' + t('Reculer de 30 secondes') + '">' + ic('rewind', 'flip-rtl') + '</button>' +
      '<button class="play-btn fp-play" data-action="toggle-play" aria-label="' + (S.playing ? t('Pause') : t('Lecture')) + '">' + G.playIcon(S.playing) + '</button>' +
      '<button class="icon-btn" data-action="ts-rel" data-v="-30" aria-label="' + t('Avancer de 30 secondes') + '"' + (S.shift ? '' : ' disabled') + '><span class="flip-x">' + ic('rewind', 'flip-rtl') + '</span></button></div>' +
      '<div class="timeshift"><input type="range" class="range" min="0" max="' + MAX_SHIFT + '" step="30" value="' + val + '" data-input="timeshift" aria-label="' + t('Revenir en arrière dans le direct, jusqu’à 2 heures') + '" aria-valuetext="' + esc(shiftStatus()) + '" style="--val:' + (val / MAX_SHIFT * 100).toFixed(1) + '%">' +
      '<div class="timeshift-labels" dir="ltr"><span>−2 h</span><span>−1 h</span><span>' + t('Direct') + '</span></div></div>' +
      '<p class="ts-status" data-ts-status>' + esc(shiftStatus()) + '</p>' +
      '<div class="ts-btns"><button class="ts-btn" data-action="ts-start">' + ic('rewind', 'flip-rtl') + t('Reprendre l’émission depuis le début') + '</button>' +
      (S.shift ? '<button class="ts-btn is-live-btn" data-action="ts-live"><span class="live-dot"></span>' + t('Revenir au direct') + '</button>' : '') + '</div></div>';
  }
  function sleepLabel() { return S.sleepEnd ? dur(Math.max(0, S.sleepEnd - nowAbs())) : ''; }
  function fpPop() {
    if (!S.fpPop) return '';
    const c = chById(S.ch);
    const seg = (act, opts, cur) => '<div class="segmented" role="group">' + opts.map((o) => '<button data-action="' + act + '" data-v="' + o[0] + '" aria-pressed="' + (cur === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
    let h = '';
    if (S.fpPop === 'timer') {
      h = '<p class="pop-title">' + ic('timer') + ' ' + t('Arrêter la radio dans…') + '</p>' +
        seg('sleep', [['15', '15 min'], ['30', '30 min'], ['60', '1 h'], ['end', t('Fin de l’émission')], ['off', t('Désactivé')]], S.sleepEnd ? S.sleepMode : 'off') +
        '<p class="pop-hint">' + (S.sleepEnd ? t('Arrêt dans') + ' <b data-sleep-left>' + sleepLabel() + '</b>' : t('Idéal pour s’endormir avec Les Nuits du Maghreb.')) + '</p>';
    }
    if (S.fpPop === 'quality') {
      h = '<p class="pop-title">' + ic('gauge') + ' ' + t('Qualité du son') + '</p>' + seg('quality', [['auto', t('Auto')], ['hd', 'HD'], ['eco', t('Économie')]], S.quality) +
        '<p class="pop-hint">' + t('Économie : moins de données, idéal en 4G ou depuis le Maghreb.') + '</p>';
    }
    if (S.fpPop === 'share') {
      h = '<p class="pop-title">' + ic('share') + ' ' + t('Partager') + ' ' + esc(chName(c)) + '</p><div class="row" style="gap:8px">' +
        '<button class="btn btn-wa btn-sm" data-action="toast" data-msg="' + esc(t('Lien prêt à partager sur WhatsApp (simulation)')) + '">' + ic('whatsapp') + 'WhatsApp</button>' +
        '<button class="btn btn-light btn-sm" data-action="copy-link">' + ic('share') + t('Copier le lien') + '</button>' +
        '<button class="btn btn-outline-light btn-sm" data-action="toast" data-msg="' + esc(t('Carte story prête (simulation)')) + '">' + ic('instagram') + t('Story') + '</button></div>';
    }
    if (S.fpPop === 'cast') {
      h = '<p class="pop-title">' + ic('speaker') + ' ' + t('Écouter sur un autre appareil') + '</p><div class="ts-btns" style="justify-content:flex-start">' +
        [t('Enceinte du salon'), t('Télévision'), t('Voiture (Bluetooth)')].map((d) => '<button class="ts-btn" data-action="toast" data-msg="' + esc(t('Connexion simulée') + ' : ' + d) + '">' + ic('speaker') + esc(d) + '</button>').join('') +
        '</div><p class="pop-hint">' + t('Sur une enceinte connectée, dites : « Écoute Radio Gazelle ».') + '</p>';
    }
    return '<div class="pop" role="region" aria-label="' + esc(t('Options')) + '">' + h + '</div>';
  }
  function fpActions() {
    const nx = nextShow(S.ch), nxi = D.SCHEDULE[S.ch].indexOf(nx), rk = S.ch + '-' + nxi;
    const q = { auto: t('Auto'), hd: 'HD', eco: t('Économie') }[S.quality];
    const btn = (act, icon, label, attrs, small, cls) => '<button class="fp-action' + (cls ? ' ' + cls : '') + '" data-action="' + act + '"' + attrs + '>' + ic(icon) + '<span>' + label + '</span>' + (small ? '<small>' + small + '</small>' : '') + '</button>';
    const pop = (v) => ' data-v="' + v + '" aria-expanded="' + (S.fpPop === v) + '"';
    return '<div class="fp-actions">' +
      btn('fav', 'heart', t('Favori'), ' aria-pressed="' + !!S.favs[S.ch] + '"') +
      btn('remind-next', 'bell', t('Rappel'), ' aria-pressed="' + !!S.reminders[rk] + '" aria-label="' + esc(t('Me rappeler') + ' : ' + showTitle(nx) + ', ' + nx.s) + '"', nx.s) +
      btn('fp-pop', 'share', t('Partager'), pop('share')) +
      btn('fp-pop', 'timer', t('Minuteur'), pop('timer'), S.sleepEnd ? '<span data-sleep-left>' + sleepLabel() + '</span>' : '', S.sleepEnd ? 'is-on' : '') +
      btn('fp-pop', 'gauge', t('Qualité'), pop('quality'), q) +
      btn('fp-pop', 'cast', t('Enceinte'), pop('cast')) + '</div>' + fpPop();
  }
  function fpMain() {
    const c = chById(S.ch);
    return '<div class="fp-main" data-block="fpmain"><div class="fp-hero">' + fpVisual(c) + '<div class="fp-info">' + fpShow(c) + fpWave(c) + '</div></div>' + fpControls() + fpActions() + '</div>';
  }
  function chatList() {
    return S.chat.slice().reverse().map((m) => '<div class="chat-msg' + (m.dedi ? ' is-dedi' : '') + (m.mine ? ' is-mine' : '') + '"><span class="chat-av" aria-hidden="true">' + esc(initials(m.n) || '?') + '</span>' +
      '<div class="chat-bubble"><b>' + esc(m.n) + '</b>' + (m.p ? ' <span class="chat-from">· ' + esc(m.p) + '</span>' : '') + (m.dedi ? ' <span class="badge-mini">' + ic('heart') + t('Dédicace') + '</span>' : '') +
      '<br>' + esc(m.m) + '<small>' + esc(m.ago === 'now' ? t('à l’instant') : G.agoText(m.ago)) + '</small></div></div>').join('');
  }
  function fpPanel() {
    const c = chById(S.ch), m = minOfDay();
    let h = '';
    if (S.fpTab === 'chat') {
      h = '<button class="ts-btn" data-action="open-dedicace" style="justify-self:start">' + ic('heart') + t('Envoyer une dédicace') + '</button>' + chatList();
    } else if (S.fpTab === 'captions') {
      const caps = D.CAPTIONS[S.ch] || [], n = caps.length, cur = S.capIdx, ar = S.capLang === 'ar';
      h = '<div class="caption-tools"><span class="xs cap-note">' + ic('captions') + ' ' + t('Transcription et traduction automatiques') + '</span>' +
        '<div class="segmented" role="group" aria-label="' + t('Langue des sous-titres') + '"><button data-action="cap-lang" data-v="fr" aria-pressed="' + !ar + '" lang="fr">FR</button><button data-action="cap-lang" data-v="ar" aria-pressed="' + ar + '" lang="ar">ع</button></div></div>';
      for (let i = Math.max(0, cur - 4); i <= cur; i++) {
        h += '<p class="caption-line' + (i === cur ? ' is-current' : '') + '" lang="' + (ar ? 'ar' : 'fr') + '" dir="' + (ar ? 'rtl' : 'ltr') + '"><time dir="ltr">' + clock(secOfDay() - (cur - i) * 8) + '</time>' + esc(caps[i % n][ar ? 1 : 0]) + '</p>';
      }
      h += '<p class="xs cap-beta">' + t('Bêta : la traduction peut contenir des erreurs.') + '</p>';
    } else {
      h = D.SCHEDULE[S.ch].map((e, i) => {
        const s = toMin(e.s), en = toMin(e.e), live = m >= s && m < en, past = m >= en, k = S.ch + '-' + i;
        return '<div class="fp-sched' + (live ? ' is-live' : '') + (past ? ' is-past' : '') + '"><time>' + e.s + '</time><div><b>' + esc(showTitle(e)) + '</b><span>' + esc(hostLine(e)) + '</span></div>' +
          (live ? G.badgeLive(true) : past ? '<span></span>' : '<button class="icon-btn" data-action="remind-show" data-key="' + k + '" aria-pressed="' + !!S.reminders[k] + '" aria-label="' + esc(t('Me rappeler') + ' : ' + showTitle(e)) + '">' + ic('bell') + '</button>') + '</div>';
      }).join('');
    }
    return '<div class="fp-panel" data-block="fppanel" id="fp-panel" role="tabpanel" aria-labelledby="fp-tab-' + S.fpTab + '"' + (S.fpTab === 'chat' ? ' aria-live="polite"' : '') + ' style="' + chStyle(c) + '">' + h + '</div>';
  }
  function fpSide() {
    const tabs = [['chat', t('Dédicaces & chat')], ['captions', t('Sous-titres en direct') + '<span class="beta">' + t('Bêta') + '</span>'], ['sched', t('Programme')]];
    return '<aside class="fp-side" data-block="fpside"><div class="fp-tabs" role="tablist" aria-label="' + t('Autour du direct') + '">' +
      tabs.map((x) => '<button role="tab" id="fp-tab-' + x[0] + '" aria-selected="' + (S.fpTab === x[0]) + '" aria-controls="fp-panel" tabindex="' + (S.fpTab === x[0] ? 0 : -1) + '" data-action="fp-tab" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>' +
      fpPanel() +
      (S.fpTab === 'chat' ? '<form class="chat-form" data-form="chat"><label class="visually-hidden" for="chat-m">' + t('Votre message') + '</label><input id="chat-m" name="m" class="input" maxlength="140" autocomplete="off" placeholder="' + t('Écrivez au studio…') + '" required>' +
        '<button class="btn btn-primary fp-send" aria-label="' + t('Envoyer') + '">' + ic('send', 'flip-rtl') + '</button></form>' : '') + '</aside>';
  }
  function fpChs() {
    return CH.map((x, i) => '<button style="' + chStyle(x) + '" data-action="zap" data-ch="' + x.id + '" aria-pressed="' + (x.id === S.ch) + '" aria-label="' + esc(chName(x)) + ' (' + (i + 1) + ')">' + esc(chShort(x)) + '</button>').join('');
  }
  function fullPlayer() {
    const c = chById(S.ch);
    return '<div class="fp" role="dialog" aria-modal="true" aria-labelledby="fp-title" style="' + chStyle(c) + '">' +
      '<div class="fp-top"><button class="icon-btn" data-action="fp-close" aria-label="' + t('Réduire le lecteur') + '">' + ic('chevronDown') + '</button>' +
      '<div class="fp-chs" role="group" aria-label="' + t('Choisir une antenne') + '">' + fpChs() + '</div>' +
      '<button class="cam-toggle" data-action="cam" aria-pressed="' + S.cam + '">' + ic('video') + '<span>' + t('Caméra studio') + '</span></button></div>' +
      '<div class="fp-body">' + fpMain() + fpSide() + '</div></div>';
  }

  /* ======================= Fenêtres (modales) ======================= */
  function modalShell(inner, cls, frOnly) {
    return '<div class="modal-backdrop" data-backdrop><div class="modal' + (cls ? ' ' + cls : '') + '" role="dialog" aria-modal="true" aria-labelledby="modal-title"' + (frOnly && isAr() ? ' lang="fr" dir="ltr" data-fr-only' : '') + '>' +
      '<button class="icon-btn modal-close" data-action="modal-close" aria-label="' + t('Fermer') + '">' + ic('x') + '</button>' + inner + '</div></div>';
  }
  const field = (id, label, control, full) => '<div class="field' + (full ? ' full' : '') + '"><label for="' + id + '">' + label + '</label>' + control + '</div>';
  const arrOptions = () => D.ARRONDISSEMENTS.slice().sort((a, b) => a[0] - b[0]).map((a) => '<option>' + a[0] + (a[0] === 1 ? 'er' : 'e') + ' · ' + esc(a[1]) + '</option>').join('') + '<option>' + t('Hors Marseille') + '</option>';

  function adhanModal(k, opts) {
    const p = PR[k], T = times(), c = chById(S.ch);
    const fr = 'C’est l’heure de la prière <span class="nw">' + p.al + '</span>', ar = 'حان وقت صلاة ' + p.ar;
    return '<div class="modal-backdrop" data-backdrop="adhan"><div class="modal modal-adhan' + (A.playing ? ' is-adhan-playing' : '') + '" role="alertdialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="adhan-desc">' +
      '<button class="icon-btn modal-close" data-action="adhan-skip" aria-label="' + t('Fermer') + '">' + ic('x') + '</button>' +
      '<div class="adhan-crescent">' + IC.bigCrescent() + '</div>' +
      '<h2 id="modal-title"' + (isAr() ? ' lang="ar"' : '') + '>' + (isAr() ? ar : fr) + '</h2>' +
      '<p class="adhan-ar" lang="' + (isAr() ? 'fr' : 'ar') + '"' + (isAr() ? ' style="font-family:var(--font-text);font-size:18px"' : '') + '>' + (isAr() ? fr : ar) + '</p>' +
      '<p class="adhan-time">' + hhmm(T[k]) + ' · ' + t('Marseille') + (opts.preview ? ' · ' + t('Aperçu') : '') + '</p>' +
      '<div class="duck" id="adhan-desc"><span class="duck-meter" aria-hidden="true"><span class="duck-knob"></span></span><span><b>' + (S.playing ? t('Le direct baisse en fondu') : t('Le direct est en pause')) + '</b>' +
      esc(chName(c)) + ' ' + t('reprend juste après l’adhan.') + '</span></div>' +
      '<div class="adhan-wave" aria-hidden="true">' + '<i></i>'.repeat(17) + '</div>' +
      '<div class="modal-actions"><button class="btn btn-gold btn-lg" data-action="adhan-listen" aria-pressed="' + A.playing + '">' + ic(A.playing ? 'pause' : 'volume') + (A.playing ? t('Adhan en cours…') : t('Écouter l’adhan')) + '</button>' +
      '<button class="btn btn-outline-light btn-lg" data-action="adhan-skip">' + t('Continuer le direct') + '</button></div>' +
      '<p class="adhan-note">' + t('Voix') + ' ' + S.adhanVoice + ' · ' + t('enregistrement fourni par la radio') + ' · ' + t('réglages dans la page Prière') + '</p></div></div>';
  }

  function searchIndex() {
    const items = [];
    const page = (r, title, icon, sub, anchor) => items.push({ href: '#/' + r, anchor, title, sub: sub || t('Page'), icon });
    page('direct', t('Direct'), 'radio', t('Les 4 antennes en direct'));
    page('programmes', t('Programmes'), 'calendar', t('La grille des 4 antennes'));
    page('priere', t('Horaires de prière'), 'crescent', t('Prière') + ' · ' + t('Marseille'));
    page('priere', t('Qibla'), 'compass', t('Prière'), 'qibla');
    page('priere', t('Calendrier du mois'), 'calendar', t('Prière'), 'calendrier');
    page('communaute', t('Envoyer une dédicace'), 'heart', t('Communauté'), 'dedicaces');
    page('communaute', t('Le carnet'), 'book', t('Communauté'), 'carnet');
    page('communaute', t('Agenda de Marseille'), 'calendar', t('Communauté'), 'agenda');
    page('podcasts', t('Podcasts & replays'), 'podcast');
    page('marseille-maghreb', t('Marseille & Maghreb'), 'globe', t('Carte des 16 arrondissements'));
    page('marseille-maghreb', t('Départs du port de Marseille'), 'ship', t('Marseille & Maghreb'), 'departs');
    page('soutenir', t('Soutenir la radio'), 'heart', t('Dons, adhésion, bénévolat'));
    page('annonceurs', t('Annonceurs'), 'megaphone', t('Kit média et contact'));
    page('a-propos', t('À propos'), 'info', t('La radio, l’équipe, nous contacter'));
    CH.forEach((c) => items.push({ href: '#/chaine/' + c.id, title: chName(c), sub: t('Studio') + ' ' + c.studio + ' · ' + chTheme(c), icon: G.CH_ICON[c.id], c }));
    CH.forEach((c) => D.SCHEDULE[c.id].forEach((e, i) => items.push({ action: 'pg-open', ch: c.id, i, title: showTitle(e), sub: t('Émission') + ' · ' + chShort(c) + ' · ' + e.s + ' – ' + e.e + ' · ' + showHost(e), icon: 'mic', c, extra: e.d })));
    D.PODCASTS.forEach((p) => items.push({ href: '#/podcasts/' + p.id, title: G.podTitle(p), sub: t('Podcast') + ' · ' + (isAr() ? chName(chById(p.ch)) : p.show) + ' · ' + p.dur + ' ' + t('min'), icon: 'podcast', c: chById(p.ch), extra: p.sum + ' ' + p.chap.map((x) => x[1]).join(' ') }));
    D.NEWS.forEach((n) => items.push({ action: 'news', id: n.id, title: L(n, 't'), sub: t('Actualité') + ' · ' + L(n, 'ago'), icon: 'news', c: chById(n.ch) }));
    D.EVENTS.forEach((e) => items.push({ href: '#/communaute', anchor: 'agenda', title: L(e, 't'), sub: t('Agenda') + ' · ' + L(e, 'wd') + ' ' + e.day + ' ' + L(e, 'mon') + ' · ' + L(e, 'place'), icon: 'calendar' }));
    return items;
  }
  const showHost = (e) => G.showHost(e);
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function searchResults(q) {
    const all = searchIndex(), nq = norm(q.trim());
    let list;
    if (!nq) list = [all[2], all[0], all.find((x) => x.href === '#/podcasts/p4'), all[5], all[10], all[14]].filter(Boolean);
    else list = all.filter((x) => norm(x.title + ' ' + x.sub + ' ' + (x.extra || '')).indexOf(nq) >= 0).slice(0, 14);
    if (!list.length) return '<p class="empty">' + t('Aucun résultat. Essayez « chaâbi », « retraite » ou « Belsunce ».') + '</p>';
    return (nq ? '' : '<p class="field-label" style="margin:4px 12px">' + t('Suggestions') + '</p>') + list.map((x) => {
      const inner = '<span class="sr-ic"' + (x.c ? ' style="' + chStyle(x.c) + '"' : '') + '>' + ic(x.icon) + '</span><span><b>' + esc(x.title) + '</b><span>' + esc(x.sub) + '</span></span>';
      return x.href
        ? '<a class="search-result" role="listitem" href="' + x.href + '"' + (x.anchor ? ' data-anchor="' + x.anchor + '"' : '') + '>' + inner + '</a>'
        : '<button class="search-result" role="listitem" data-action="' + x.action + '"' + (x.id ? ' data-id="' + x.id + '"' : '') + (x.ch ? ' data-ch="' + x.ch + '" data-i="' + x.i + '"' : '') + '>' + inner + '</button>';
    }).join('');
  }

  const MODALS = {
    dedicace: () => modalShell('<h2 id="modal-title">' + t('Envoyer une dédicace') + '</h2><p class="modal-lead">' + t('Elle sera lue à l’antenne et affichée sur le mur des dédicaces.') + '</p><div class="mt-16">' + G.dediForm(true) + '</div>'),
    vocal: () => modalShell('<h2 id="modal-title">' + t('Laissez un vocal à l’antenne') + '</h2><p class="modal-lead">' + t('Une dédicace, un témoignage, une question pour l’invité ? 60 secondes maximum.') + '</p><div class="mt-16">' + G.vocalStudio() + '</div>'),
    news: (id) => {
      const n = D.NEWS.find((x) => x.id === id) || D.NEWS[0], c = chById(n.ch);
      return modalShell(G.ph(c, n.icon, 'news-modal-ph', t('Reportage')) + '<p class="news-meta mt-16">' + G.tag(c) + '<span>' + esc(L(n, 'ago')) + '</span></p>' +
        '<h2 id="modal-title" class="mt-8">' + esc(L(n, 't')) + '</h2><p class="modal-lead" style="font-size:17px">' + esc(L(n, 'x')) + '</p>' +
        '<p class="placeholder-text mt-16">' + t('[Article complet rédigé par la rédaction]') + '</p>' +
        '<div class="modal-actions"><button class="btn btn-primary" data-action="play" data-ch="' + n.ch + '">' + ic('play', 'ic-play') + t('Écouter') + ' ' + esc(chShort(c)) + '</button>' +
        '<button class="btn btn-ghost" data-action="toast" data-msg="' + esc(t('Lien de l’article copié (simulation)')) + '">' + ic('share') + t('Partager') + '</button></div>', 'modal-lg');
    },
    event: () => {
      const types = ['Concert', 'Solidarité', 'Débat', 'Emploi', 'Permanence', 'Jeunesse', 'Culture'];
      return modalShell('<h2 id="modal-title">' + t('Proposer un événement') + '</h2><p class="modal-lead">' + t('Concert, permanence, collecte, match… Publication après validation par la radio.') + '</p>' +
        '<form class="form-grid mt-16" data-form="event">' +
        field('ev-t', t('Nom de l’événement'), '<input id="ev-t" name="t" class="input" required maxlength="80">', true) +
        field('ev-d', t('Date'), '<input id="ev-d" name="d" type="date" class="input" required value="2026-12-19">') +
        field('ev-h', t('Heure'), '<input id="ev-h" name="h" type="time" class="input" value="18:00">') +
        field('ev-a', t('Arrondissement'), '<select id="ev-a" name="a" class="select">' + arrOptions() + '</select>') +
        field('ev-ty', t('Type'), '<select id="ev-ty" name="ty" class="select">' + types.map((x) => '<option value="' + x + '">' + esc(t(x)) + '</option>').join('') + '</select>') +
        field('ev-c', t('Contact (e-mail ou téléphone)'), '<input id="ev-c" name="c" class="input" required maxlength="60">', true) +
        '<label class="check full"><input type="checkbox" name="free" checked> ' + t('Entrée gratuite') + '</label>' +
        '<div class="full"><button class="btn btn-primary btn-lg">' + ic('send', 'flip-rtl') + t('Envoyer pour validation') + '</button></div></form>');
    },
    condo: (i) => {
      const x = D.CARNET.deces[i] || D.CARNET.deces[0];
      return modalShell('<p class="avis-formula" lang="ar" dir="rtl" style="text-align:center;margin-bottom:8px">إنا لله وإنا إليه راجعون</p><h2 id="modal-title">Condoléances à la famille de ' + esc(x.n) + '</h2>' +
        '<p class="modal-lead">Votre message est transmis à la famille par la radio. Il n’est pas publié sur le site.</p>' +
        '<form class="form-grid mt-16" data-form="condo">' + field('co-n', 'Votre prénom', '<input id="co-n" name="n" class="input" required maxlength="30">', true) +
        field('co-m', 'Votre message', '<textarea id="co-m" name="m" class="textarea" required maxlength="300"></textarea>', true) +
        '<div class="full"><button class="btn btn-dark btn-lg">' + ic('send') + 'Transmettre à la famille</button></div></form>', '', true);
    },
    entraide: (k) => {
      const need = k === 'besoin';
      return modalShell('<h2 id="modal-title">' + (need ? 'Publier une demande d’aide' : 'Proposer mon aide') + '</h2><p class="modal-lead">' +
        (need ? 'Décrivez votre besoin. La radio vérifie chaque annonce avant de la publier.' : 'Du temps, des objets, des compétences : dites-nous ce que vous pouvez offrir.') + '</p>' +
        '<form class="form-grid mt-16" data-form="entraide">' + field('en-t', need ? 'De quoi avez-vous besoin ?' : 'Que proposez-vous ?', '<input id="en-t" name="t" class="input" required maxlength="90" placeholder="' + (need ? 'Ex. : aide pour remplir un dossier CAF' : 'Ex. : je conduis le samedi matin') + '">', true) +
        field('en-a', 'Quartier', '<select id="en-a" name="a" class="select">' + arrOptions() + '</select>') +
        field('en-c', 'Être contacté par', '<select id="en-c" name="c" class="select"><option>La radio (anonyme)</option><option>WhatsApp</option><option>Téléphone</option></select>') +
        '<label class="check full"><input type="checkbox" required> J’accepte que mon annonce soit publiée sans mon nom de famille.</label>' +
        '<div class="full"><button class="btn btn-primary btn-lg">' + ic('send') + 'Envoyer</button></div></form>', '', true);
    },
    story: (id) => {
      const p = D.PODCASTS.find((x) => x.id === id) || D.PODCASTS[3], c = chById(p.ch);
      const quote = p.transcript ? p.transcript[2][1] : p.sum;
      return modalShell('<h2 id="modal-title">Partager un extrait de 30 secondes</h2><p class="modal-lead">Une carte « story » avec l’extrait audio, prête pour WhatsApp, Instagram ou TikTok.</p>' +
        '<div class="story-wrap mt-16"><div class="share-story" style="' + chStyle(c) + '"><div class="row" style="gap:8px">' + IC.logoMark() + '<span class="logo-word"><b>Radio Gazelle</b></span></div>' +
        '<q>' + esc(quote) + '</q><div><span class="story-wave" aria-hidden="true">' + '<i></i>'.repeat(24) + '</span><p class="xs story-meta">' + esc(p.show) + ' · ' + esc(c.short) + '<br>0:00 – 0:30</p></div></div>' +
        '<div class="stack"><label class="field-label" for="st-start">Début de l’extrait</label><input id="st-start" type="range" class="range" min="0" max="' + (p.dur * 60 - 30) + '" value="' + (p.transcript ? p.transcript[2][0] : 0) + '" style="--val:12%">' +
        '<p class="muted small">Faites glisser pour choisir le passage. L’extrait dure 30 secondes.</p>' +
        '<button class="btn btn-wa" data-action="toast" data-msg="Story prête à partager sur WhatsApp (simulation)">' + ic('whatsapp') + 'WhatsApp</button>' +
        '<button class="btn btn-outline" data-action="toast" data-msg="Story prête pour Instagram (simulation)">' + ic('instagram') + 'Instagram</button>' +
        '<button class="btn btn-ghost" data-action="toast" data-msg="Vidéo de l’extrait téléchargée (simulation)">' + ic('download') + 'Télécharger la vidéo</button></div></div>', 'modal-lg', true);
    },
    search: () => modalShell('<h2 id="modal-title" class="visually-hidden">' + t('Rechercher') + '</h2><div class="pod-search">' + ic('search') +
      '<label class="visually-hidden" for="search-q">' + t('Rechercher') + '</label><input id="search-q" class="input" type="search" data-input="search" placeholder="' + t('Une émission, un podcast, un événement…') + '" autocomplete="off"></div>' +
      '<div class="search-results" role="list" data-search-results>' + searchResults('') + '</div>', 'search-modal'),
    install: () => modalShell('<h2 id="modal-title">' + t('Installer l’application') + '</h2><p class="modal-lead">' + t('Radio Gazelle sur l’écran d’accueil de votre téléphone, sans passer par un store.') + '</p>' +
      '<ol class="install-steps mt-16"><li>' + ic('smartphone') + t('Ouvrez le site sur votre téléphone') + '</li><li>' + ic('share') + t('Touchez « Partager » puis « Sur l’écran d’accueil »') + '</li><li>' + ic('radio') + t('C’est prêt : les 4 antennes en un geste') + '</li></ol>' +
      '<div class="modal-actions"><button class="btn btn-primary" data-action="modal-close">' + t('Compris') + '</button></div>')
  };
  const MODAL_FR = { condo: 1, entraide: 1, story: 1 };

  /* ======================= Tiroirs ======================= */
  function drawerShell(title, body, frOnly) {
    const fr = frOnly && isAr();
    return '<div class="drawer-backdrop" data-action="drawer-close"></div><aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title"' + (fr ? ' lang="fr" dir="ltr" data-fr-only' : '') + '>' +
      '<div class="drawer-head"><h2 id="drawer-title" class="card-title">' + title + '</h2><button class="icon-btn" data-action="drawer-close" aria-label="' + t('Fermer') + '">' + ic('x') + '</button></div>' + body + '</aside>';
  }
  function menuDrawer() {
    const items = [['', 'Accueil', 'home'], ['direct', 'Direct', 'radio'], ['programmes', 'Programmes', 'calendar'], ['podcasts', 'Podcasts', 'podcast'], ['priere', 'Prière', 'crescent'],
      ['communaute', 'Communauté', 'users'], ['marseille-maghreb', 'Marseille & Maghreb', 'globe'], ['soutenir', 'Soutenir', 'heart'], ['annonceurs', 'Annonceurs', 'megaphone'], ['a-propos', 'À propos', 'info']];
    const r = G.route();
    return drawerShell(t('Menu'), '<div class="drawer-body mobile-menu"><nav aria-label="' + t('Navigation principale') + '">' +
      items.map((n) => '<a href="#/' + n[0] + '"' + (r === n[0] || (n[0] === 'direct' && r === 'chaine') ? ' aria-current="page"' : '') + '>' + ic(n[2]) + t(n[1]) + '</a>').join('') + '</nav>' +
      G.langSwitch() + '<div class="stack"><button class="btn btn-ghost btn-block" data-action="search-open">' + ic('search') + t('Rechercher') + '</button>' +
      '<button class="btn btn-ghost btn-block" data-action="facile-on"><span class="aa">Aa+</span>' + t('Mode facile') + '</button>' +
      '<button class="btn btn-primary btn-block" data-action="open-dedicace">' + ic('heart') + t('Envoyer une dédicace') + '</button></div></div>');
  }

  /* ======================= Mode Facile ======================= */
  function facile() {
    const c = chById(S.ch), sh = liveShow(c.id), np = nextPrayer(), vol = S.muted ? 0 : S.volume;
    return '<div class="facile" role="main" aria-label="' + t('Mode facile') + '"><div class="container">' +
      '<div class="facile-top">' + G.logo() + '<button class="facile-exit" data-action="facile-off">' + ic('x') + t('Quitter le mode facile') + '</button></div>' +
      '<p class="facile-clock"><b data-clock-hm>' + hhmm(minOfDay()) + '</b><span>' + esc(dateLong()) + '</span></p>' +
      '<p class="facile-prayer">' + ic('crescent') + '<span>' + t('Prochaine prière') + ' : <b data-np-name>' + pName(np.k) + ' ' + hhmm(np.at) + '</b> <span data-np-in>' + t('dans') + ' ' + dur(np.in) + '</span></span></p>' +
      '<h1>' + t('Choisissez votre radio') + '</h1><div class="facile-chs">' +
      CH.map((x) => { const on = x.id === S.ch; return '<button class="facile-ch" style="' + chStyle(x) + '" data-action="facile-ch" data-ch="' + x.id + '" aria-pressed="' + on + '">' +
        (on && S.playing ? '<span class="facile-on">' + ic('volume') + t('En écoute') + '</span>' : '<span></span>') + '<b>' + esc(chName(x)) + '</b><span>' + esc(chTheme(x)) + '</span></button>'; }).join('') + '</div>' +
      '<div class="facile-ctrl"><button class="facile-btn play" data-action="toggle-play">' + G.playIcon(S.playing) + (S.playing ? t('Pause') : t('Écouter')) + '</button>' +
      '<button class="facile-btn light" data-action="facile-vol" data-v="-10">' + ic('minus') + t('Moins fort') + '</button>' +
      '<button class="facile-btn light" data-action="facile-vol" data-v="10">' + ic('plus') + t('Plus fort') + '</button></div>' +
      '<div class="facile-vol">' + ic('volume') + '<span>' + t('Volume') + '</span><span class="facile-vol-bar" role="meter" aria-label="' + t('Volume') + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + vol + '"><i style="width:' + vol + '%"></i></span><b>' + vol + ' %</b></div>' +
      '<div class="facile-now">' + t('En ce moment sur') + ' ' + esc(chName(c)) + ' : <b>' + esc(showTitle(sh)) + '</b><small>' + esc(hostLine(sh)) + ' · ' + sh.s + ' – ' + sh.e + '</small></div>' +
      '<button class="btn btn-wa facile-call" data-action="toast" data-msg="' + esc(t('Appel du standard : 04 XX XX XX XX (simulation)')) + '">' + ic('phone') + t('Appeler la radio') + '</button></div></div>';
  }

  /* ======================= Panneau de démonstration ======================= */
  const DEMO_PAGES = [['', 'Accueil'], ['direct', 'Direct'], ['chaine/98fm', 'Chaîne 98 FM'], ['chaine/solidarite', 'Chaîne Solidarité'], ['chaine/musique', 'Chaîne Musique'], ['chaine/debats', 'Chaîne Débats'],
    ['programmes', 'Programmes'], ['priere', 'Prière'], ['communaute', 'Communauté'], ['podcasts', 'Podcasts'], ['podcasts/p4', 'Épisode + transcription'], ['marseille-maghreb', 'Marseille & Maghreb'],
    ['soutenir', 'Soutenir'], ['annonceurs', 'Annonceurs'], ['a-propos', 'À propos'], ['design-system', 'Design system']];
  function demoPanel() {
    const seasons = [['normal', 'Normal'], ['ramadan', 'Ramadan'], ['aid', 'Aïd'], ['yennayer', 'Yennayer'], ['match', 'Soir de match'], ['traversee', 'Traversée']];
    const langs = [['fr', 'Français'], ['ar', 'العربية'], ['zgh', 'ⵣ Tamazight']];
    const presets = [['06:52', 'Avant Fajr'], ['13:34', 'Démo'], ['17:02', 'Avant Maghrib'], ['21:30', 'Soirée']];
    const sw = (act, on, label) => '<div class="dp-row">' + G.switchBtn(act, on, label) + '</div>';
    return '<div class="demo-panel" id="demo-panel" role="region" aria-label="Panneau de démonstration" lang="fr" dir="ltr">' +
      '<h2>Panneau de démonstration</h2><p class="dp-sub">Pour présenter la maquette : ce panneau n’existera pas sur le site final.</p>' +
      '<div class="dp-sec"><p class="dp-label">Langue</p><div class="dp-opts">' + langs.map((l) => '<button data-action="lang" data-l="' + l[0] + '" aria-pressed="' + (S.lang === l[0]) + '"' + (l[0] === 'fr' ? '' : ' lang="' + l[0] + '"') + '>' + l[1] + '</button>').join('') + '</div></div>' +
      '<div class="dp-sec"><p class="dp-label">Saison et événements</p><div class="dp-opts">' + seasons.map((s) => '<button data-action="season" data-v="' + s[0] + '" aria-pressed="' + (S.season === s[0]) + '">' + s[1] + '</button>').join('') + '</div></div>' +
      '<div class="dp-sec"><p class="dp-label">Affichage</p>' + sw('facile-toggle', S.facile, 'Mode Facile (seniors)') + sw('theme-toggle', S.theme === 'dark', 'Thème sombre') +
      sw('adhan-toggle', S.adhanOn, 'Adhan activé sur le site') + sw('motion-toggle', S.noMotion, 'Réduire les animations') + '</div>' +
      '<div class="dp-sec"><p class="dp-label">Simulations</p>' +
      '<button class="dp-btn" data-action="sim-adhan">' + ic('crescent') + 'Simuler l’heure de la prière</button>' +
      '<button class="dp-btn" data-action="sim-dedicace">' + ic('heart') + 'Simuler une dédicace entrante</button>' +
      '<button class="dp-btn" data-action="sim-flash">' + ic('news') + 'Simuler un flash info</button>' +
      '<button class="dp-btn" data-action="open-player">' + ic('maximize') + 'Ouvrir le lecteur plein écran</button></div>' +
      '<div class="dp-sec"><p class="dp-label">Heure simulée à Marseille</p><div class="dp-time"><output data-clock>' + clock(secOfDay()) + '</output>' +
      '<label class="visually-hidden" for="dp-time">Changer l’heure</label><input id="dp-time" type="time" data-input="sim-time" value="' + hhmm(minOfDay()) + '"></div>' +
      '<div class="dp-opts">' + presets.map((p) => '<button data-action="sim-time" data-v="' + p[0] + '">' + p[0] + ' · ' + p[1] + '</button>').join('') + '</div></div>' +
      '<div class="dp-sec"><p class="dp-label">Toutes les pages</p><div class="dp-links">' + DEMO_PAGES.map((p) => '<a href="#/' + p[0] + '">' + p[1] + '</a>').join('') + '</div></div>' +
      '<p class="dp-foot">Sons, vidéos et données simulés. Clavier : 1 à 4 = antennes · Espace = lecture/pause · Échap = fermer.</p></div>';
  }
  function demoFab() {
    return '<button class="demo-fab" data-action="demo-toggle" aria-expanded="' + S.demoOpen + '" aria-controls="demo-panel" lang="fr">' + ic(S.demoOpen ? 'x' : 'sliders') + '<span>Démo</span></button>';
  }

  /* ======================= Toasts ======================= */
  function toast(msg, icon) {
    const root = document.getElementById('toasts');
    if (!root || !msg) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = G.typo(ic(icon || 'checkCircle') + '<span>' + esc(msg) + '</span>');
    root.appendChild(el);
    while (root.children.length > 3) root.removeChild(root.firstChild);
    setTimeout(() => { el.classList.add('is-leaving'); setTimeout(() => el.remove(), 320); }, 3800);
  }

  /* État de la fenêtre d'adhan */
  const A = { open: false, k: null, playing: false, preview: false, timer: null };

  const WAVE = Array.from({ length: 72 }, (_, i) => Math.round(22 + 70 * Math.abs(Math.sin(i * 1.71) * Math.cos(i * 0.37 + 0.6))));

  function fpWave(c) {
    const sh = heardShow(c.id), pct = G.progress(sh, minOfDay() - (c.id === S.ch ? S.shift / 60 : 0));
    const on = Math.round(pct / 100 * WAVE.length);
    return '<div class="fp-wave-row"><span class="tnum">' + sh.s + '</span><div class="fp-wave" data-wave="' + c.id + '" aria-hidden="true">' +
      WAVE.map((h, i) => '<i style="height:' + h + '%"' + (i < on ? ' class="on"' : '') + '></i>').join('') + '</div><span class="tnum">' + sh.e + '</span></div>';
  }

  Object.assign(G, {
    withLang, frWrap, MAX_SHIFT, shiftStatus, fullPlayer, fpMain, fpSide, fpPanel, fpControls, fpChs, chatList, sleepLabel,
    modalShell, MODALS, MODAL_FR, adhanModal, A, searchResults, drawerShell, menuDrawer, facile, demoPanel, demoFab, toast
  });
})(window.GZ);

/* Pages : accueil, direct, pages chaînes (gabarit + modules signature). */
(function (G) {
  'use strict';
  const { D, t, L, esc, nf, isAr, isZgh, hhmm, dur, initials, arrLabel, S, times, nextPrayer, CH, chById, chStyle, chName, chShort,
    chTheme, liveShow, nextShow, progress, showTitle, showDesc, hostLine, isMusicHost, toMin, minOfDay, IC, ic } = G;

  /* ---------- Bandeaux de saison (sous le fil) ---------- */
  function seasonBanner() {
    const s = S.season;
    if (s === 'aid') {
      return '<div class="season-banner banner-aid"><div class="container">' +
        '<p class="aid-title">' + t('Aïd Moubarak !') + (isAr() ? '' : '<span class="ar" lang="ar">عيد مبارك</span>') + '</p>' +
        '<p>' + t('Toute l’équipe de Radio Gazelle vous souhaite une belle fête.') + '</p>' +
        '<a class="btn btn-sm btn-gold" href="#/" data-anchor="carte-aid">' + ic('gift') + t('Créer ma carte') + '</a></div></div>';
    }
    if (s === 'yennayer') {
      return '<div class="season-banner banner-yennayer"><div class="container">' +
        '<p class="yz-title">' + IC.yaz() + (isAr() ? ' سنة أمازيغية سعيدة — ' : ' Aseggas ameggaz — ') + '<span class="tif" lang="zgh">ⴰⵙⴳⴳⴰⵙ ⴰⵎⴳⴳⴰⵣ</span>' + (isAr() ? ' — يناير 2977' : ' — Yennayer 2977') + '</p>' +
        '<p>' + t('Bonne année amazighe ! Fête de Yennayer le 12 janvier, salle des fêtes du 2e.') + '</p></div></div>';
    }
    if (s === 'match') {
      return '<div class="season-banner banner-match"><div class="container">' +
        '<span class="score"><small>OM</small> 2 – 1 <small>OL</small><span class="min"><span class="live-dot"></span><span data-match-min>67’</span></span></span>' +
        '<p><b>' + t('Soir de match') + '</b> · ' + t('Spéciale Virage Gazelle sur Gazelle Musique') + '</p>' +
        '<div class="supporters" aria-label="' + t('Mur des supporters') + '"><span>Yanis (13e) : Allez l’OM !</span><span>Samir (Oran) : On regarde depuis le Maghreb 🇩🇿</span><span>Nora (15e) : Quel but !</span><span>Karim : Droit au but !</span></div>' +
        '<button class="btn btn-sm btn-light" data-action="play" data-ch="musique">' + ic('play', 'ic-play') + t('Écouter') + '</button></div></div>';
    }
    if (s === 'traversee') {
      const f = D.FERRIES.slice(0, 3);
      return '<div class="season-banner banner-traversee"><div class="container">' +
        '<p><b>' + ic('ship') + ' ' + t('Saison des traversées') + '</b> · ' + t('Départs du port de Marseille') + '</p>' +
        '<div class="trav-next">' + f.map((x) => '<span><time>' + x.h + '</time>' + esc(isAr() ? x.ar : x.d) + ' · ' + esc(L(x, 's')) + '</span>').join('') + '</div>' +
        '<a class="btn btn-sm btn-light" href="#/marseille-maghreb" data-anchor="departs">' + t('Tous les départs') + '</a></div></div>';
    }
    return '';
  }

  /* ---------- Accueil ---------- */
  function hero() {
    const kicker = (S.season === 'ramadan' ? t('Ramadan Moubarak') + ' · ' : '') + t('En direct sur 4 antennes');
    return '<section class="hero" aria-labelledby="hero-title"><div class="container"><div class="hero-text">' +
      '<p class="hero-kicker"><span class="live-dot"></span>' + kicker + '</p>' +
      '<h1 id="hero-title">' + t('Une radio, plusieurs voix, une même passion.') + '</h1>' +
      '<p class="hero-lead">' + t('Culture, solidarité, musique et débats : quatre directs en même temps, depuis nos studios de Marseille.') + '</p>' +
      '<p class="hero-links"><a class="link-more" href="#/programmes">' + t('Programmes du jour') + ' ' + ic('arrowRight') + '</a></p></div>' +
      antennas() + '</div></section>';
  }
  function zghHello() {
    if (!isZgh()) return '';
    return '<div class="zgh-hello" lang="zgh"><div class="container"><b>Azul</b><span class="tif">ⴰⵣⵓⵍ</span>' + IC.yaz() +
      '<span lang="fr">Bienvenue sur Radio Gazelle. La traduction complète en tamazight arrive bientôt.</span></div></div>';
  }
  function newsSection() {
    const n = D.NEWS;
    const feat = n[0], fc = chById(feat.ch);
    const item = (x) => { const c = chById(x.ch); return '<article class="card news-item card-link">' + G.ph(c, x.icon) +
      '<div style="display:grid;gap:6px"><p class="news-meta">' + G.tag(c) + '<span>' + esc(L(x, 'ago')) + '</span></p><h3><button class="link-reset" data-action="news" data-id="' + x.id + '">' + esc(L(x, 't')) + '</button></h3><p>' + esc(L(x, 'x')) + '</p></div></article>'; };
    return '<section class="section" aria-labelledby="s-news"><div class="container">' +
      G.sectionHead('news', t('À la une'), '<span id="s-news">' + t('L’actualité de Marseille et des quartiers') + '</span>', '', '') +
      '<div class="news-grid"><article class="card news-feature card-link">' + G.ph(fc, feat.icon, '', t('Reportage')) +
      '<div class="news-body"><p class="news-meta">' + G.tag(fc) + '<span>' + esc(L(feat, 'ago')) + '</span></p><h3><button class="link-reset" data-action="news" data-id="' + feat.id + '">' + esc(L(feat, 't')) + '</button></h3>' +
      '<p class="muted">' + esc(L(feat, 'x')) + '</p><p><button class="link-more" data-action="news" data-id="' + feat.id + '">' + t('Lire') + ' ' + ic('arrowRight') + '</button></p></div></article>' +
      '<div class="news-list">' + n.slice(1).map(item).join('') + '</div></div></div></section>';
  }
  function wall(list, cls) {
    const items = list.map(G.dediCard).join('');
    return '<div class="wall' + (S.wallPaused ? ' is-paused' : '') + (cls ? ' ' + cls : '') + '" data-block="wall"><div class="wall-track">' + items +
      '<div aria-hidden="true" style="display:contents">' + items.replace(/ is-new/g, '') + '</div></div></div>';
  }
  function communitySection() {
    const P = D.POLL_HOME;
    return '<section class="section section-alt" aria-labelledby="s-com"><div class="container">' +
      G.sectionHead('', t('Participez'), '<span id="s-com">' + t('La communauté en direct') + '</span>', t('Dédicaces, messages vocaux, votes : la radio, c’est vous.'), '') +
      '<div class="community-grid">' +
      '<div class="card card-pad wall-card"><div class="card-head"><h3 class="card-title">' + t('Le mur des dédicaces') + '</h3>' +
      '<div class="row" style="gap:6px">' + G.badgeLive() + '<button class="icon-btn" data-action="wall-pause" aria-pressed="' + S.wallPaused + '" aria-label="' + (S.wallPaused ? t('Relancer le défilement') : t('Mettre le défilement en pause')) + '">' + ic(S.wallPaused ? 'play' : 'pause') + '</button></div></div>' +
      wall(S.dedicaces) + '<button class="btn btn-primary btn-block mt-16" data-action="open-dedicace">' + ic('heart') + t('Envoyer une dédicace') + '</button></div>' +
      '<div class="card card-pad vocal-card"><button class="mic-btn" data-action="open-vocal" aria-label="' + t('Laissez un vocal à l’antenne') + '">' + ic('mic') + '</button>' +
      '<h3>' + t('Laissez un vocal à l’antenne') + '</h3><p class="muted small">' + t('Appuyez et parlez, 60 secondes maximum.') + '</p>' +
      '<button class="btn btn-ghost btn-sm" data-action="open-vocal">' + ic('mic') + t('Enregistrer') + '</button></div>' +
      '<div class="card card-pad poll-card"><div class="card-head"><h3 class="card-title">' + t('La question du jour') + '</h3></div>' +
      G.poll('home', L(P, 'q'), P.o.map((o) => L(o, 't')), S.homePoll) + '</div></div></div></section>';
  }
  function podcastSection() {
    const list = D.PODCASTS.filter((p) => S.homePodCh === 'all' || p.ch === S.homePodCh);
    const chips = [['all', t('Tous')]].concat(CH.map((c) => [c.id, chShort(c)]));
    return '<section class="section" aria-labelledby="s-pod" data-block="homepod"><div class="container">' +
      G.sectionHead('podcast', t('Réécouter'), '<span id="s-pod">' + t('Podcasts & replays') + '</span>', t('Réécoutez vos émissions, où que vous soyez.'),
        '<div class="carousel-nav"><button class="icon-btn" data-action="carousel" data-dir="-1" aria-label="' + t('Précédent') + '">' + ic('chevronLeft') + '</button><button class="icon-btn" data-action="carousel" data-dir="1" aria-label="' + t('Suivant') + '">' + ic('chevronRight') + '</button></div>') +
      '<div class="chips" role="group" aria-label="' + t('Filtrer par antenne') + '" style="margin-bottom:16px">' + chips.map((c) => '<button class="chip" data-action="home-pod" data-ch="' + c[0] + '" aria-pressed="' + (S.homePodCh === c[0]) + '"' + (c[0] !== 'all' ? ' style="' + chStyle(chById(c[0])) + '"' : '') + '>' + (c[0] !== 'all' ? '<span class="dot"></span>' : '') + esc(c[1]) + '</button>').join('') + '</div>' +
      '<div class="carousel" data-carousel>' + list.map(G.podCard).join('') + '</div>' +
      '<p class="mt-16"><a class="link-more" href="#/podcasts">' + t('Tous les podcasts') + ' ' + ic('arrowRight') + '</a></p></div></section>';
  }
  function agendaSection() {
    const arrs = ['all', '1er', '3e', '13e', '14e', '15e'];
    const list = D.EVENTS.filter((e) => S.agendaArr === 'all' || e.arr === S.agendaArr).slice(0, 4);
    return '<section class="section section-alt" aria-labelledby="s-agenda" data-block="agenda"><div class="container">' +
      G.sectionHead('calendar', t('Sortir'), '<span id="s-agenda">' + t('Agenda de Marseille') + '</span>', t('Concerts, débats, permanences et solidarité.'),
        '<button class="btn btn-ghost btn-sm" data-action="open-event-form">' + ic('plus') + t('Proposer un événement') + '</button>') +
      '<div class="chips" role="group" aria-label="' + t('Filtrer par quartier') + '" style="margin-bottom:18px">' + arrs.map((a) => '<button class="chip" data-action="agenda-arr" data-arr="' + a + '" aria-pressed="' + (S.agendaArr === a) + '">' + (a === 'all' ? t('Tous les quartiers') : esc(arrLabel(a))) + '</button>').join('') + '</div>' +
      (list.length ? '<div class="events">' + list.map(G.eventCard).join('') + '</div>' : '<p class="empty">' + t('Aucun événement dans ce quartier cette semaine.') + '</p>') +
      '</div></section>';
  }
  function maghrebSection() {
    const cities = D.LISTENER_CITIES.map((c) => Object.assign({}, c, { label: isAr() ? c.ar : c.c }));
    const weatherIcon = { sun: 'sun', 'cloud-sun': 'cloudSun', cloud: 'cloud', wind: 'wind' };
    const shown = D.MAGHREB.filter((b) => ['Alger', 'Oran', 'Constantine', 'Tunis', 'Casablanca', 'Oujda'].indexOf(b.c) >= 0);
    return '<section class="section" aria-labelledby="s-maghreb"><div class="container">' +
      G.sectionHead('', t('De Marseille au Maghreb'), '<span id="s-maghreb">' + t('La Méditerranée nous sépare, la radio nous relie.') + '</span>', '', '<a class="link-more" href="#/marseille-maghreb">' + t('Marseille & Maghreb') + ' ' + ic('arrowRight') + '</a>') +
      '<div class="mag-card"><div class="mag-map"><h3>' + t('On vous écoute depuis…') + '</h3><p class="muted small">' + t('Auditeurs connectés en ce moment (simulation)') + '</p>' +
      '<div class="globe" data-fx="globe"><canvas role="img" aria-label="' + esc(t('Globe des auditeurs') + ' : ' + cities.map((c) => c.label + ' ' + nf(c.n)).join(', ')) + '"></canvas></div>' +
      '<p class="globe-hint">' + ic('globe') + t('Faites tourner le globe') + '</p>' +
      '<div class="far-list">' + D.LISTENER_FAR.map((f) => '<span>' + ic('pin') + esc(isAr() ? f.ar : f.c) + ' <b>' + f.n + '</b></span>').join('') + '<span>' + t('et 23 autres pays') + '</span></div></div>' +
      '<div class="mag-side"><div><h3>' + ic('clock') + t('Heure et météo au Maghreb') + '</h3><div class="city-list">' +
      shown.map((b) => '<div class="city"><span><b>' + esc(isAr() ? b.ar : b.c) + '</b><small data-clock-hm>' + hhmm(minOfDay()) + '</small></span><span class="temp">' + ic(weatherIcon[b.w]) + b.temp + ' °C</span></div>').join('') +
      '</div><p class="mag-note mt-8">' + t('même heure qu’à Marseille') + '</p></div>' +
      '<div><h3>' + ic('euro') + t('Taux de change officiels') + '</h3><div class="rates">' +
      D.RATES.map((r) => '<div class="rate"><span><span class="code">' + r.code + '</span>' + esc(isAr() ? r.ar : r.label) + '</span><b>' + r.v + '</b></div>').join('') +
      '</div><p class="mag-note mt-8">1 € = … · ' + t('Taux fictifs pour la maquette') + '</p></div></div></div></div></section>';
  }
  function donHome() {
    const am = [5, 10, 20, 50];
    return '<div class="support-card" data-block="donhome"><p class="eyebrow">' + t('Soutenir') + '</p><h2 class="h2" id="s-don">' + t('Soutenir la radio') + '</h2><p class="lead">' + t('Votre don fait vivre une radio libre, locale et solidaire.') + '</p>' +
      '<div class="segmented mt-16" role="group" aria-label="' + t('Fréquence du don') + '"><button data-action="don-freq" data-v="once" aria-pressed="' + (S.don.freq === 'once') + '">' + t('Ponctuel') + '</button><button data-action="don-freq" data-v="month" aria-pressed="' + (S.don.freq === 'month') + '">' + t('Mensuel') + '</button></div>' +
      '<div class="amounts">' + am.map((a) => '<button class="amount" data-action="don-amount" data-v="' + a + '" aria-pressed="' + (S.don.amount === a) + '">' + a + ' €</button>').join('') +
      '<button class="amount" data-action="don-amount" data-v="other" aria-pressed="' + (S.don.amount === 'other') + '" style="font-size:15px">' + t('Autre') + '</button></div>' +
      '<div class="row mt-16"><button class="btn btn-primary btn-lg" data-action="don-submit">' + ic('heart') + t('Je donne') + '</button><a class="btn btn-ghost btn-lg" href="#/soutenir">' + t('Devenir membre') + '</a></div></div>';
  }
  function supportSection() {
    return '<section class="section" aria-labelledby="s-don"><div class="container"><div class="support-grid">' + donHome() +
      '<div class="partner-card"><p class="eyebrow">' + t('Annonceurs') + '</p><h2 class="h2">' + t('Devenir partenaire / annonceur') + '</h2>' +
      '<p class="lead">' + t('Touchez toute la communauté maghrébine de Marseille.') + '</p><div class="stats">' +
      '<div class="stat"><b>XX XXX</b><span>' + t('auditeurs par semaine') + '</span><em>' + t('chiffres à fournir') + '</em></div>' +
      '<div class="stat"><b>XX XXX</b><span>' + t('auditeurs en ligne / mois') + '</span><em>' + t('chiffres à fournir') + '</em></div></div>' +
      '<div class="row"><a class="btn btn-light" href="#/annonceurs">' + ic('download') + t('Kit média') + '</a><a class="btn btn-outline-light" href="#/annonceurs" data-anchor="contact-pub">' + t('Nous contacter') + '</a></div></div></div></div></section>';
  }

  /* Blocs de saison sur l'accueil */
  function khatmaCard() {
    const taken = Object.keys(S.khatma).length + (S.khatmaMine ? 1 : 0);
    return '<div class="ram-card" data-block="khatma"><h3>' + ic('book') + t('Khatma collective') + '</h3><p>' + t('Chacun réserve un hizb : ensemble, on termine la lecture du Coran.') + '</p>' +
      '<div class="khatma-progress" role="progressbar" aria-label="' + t('Khatma collective') + '" aria-valuemin="0" aria-valuemax="60" aria-valuenow="' + taken + '"><i style="width:' + (taken / 60 * 100).toFixed(1) + '%"></i></div>' +
      '<p class="small"><b>' + taken + ' / 60</b> ' + t('ahzab réservés') + (S.khatmaMine ? ' · ' + t('Votre hizb') + ' : ' + S.khatmaMine : '') + '</p>' +
      '<div class="khatma-grid">' + Array.from({ length: 60 }, (_, i) => { const n = i + 1, mine = S.khatmaMine === n, tk = S.khatma[n];
        return '<button class="hizb' + (tk ? ' is-taken' : '') + (mine ? ' is-mine' : '') + '" data-action="khatma" data-n="' + n + '"' + (tk ? ' disabled' : '') + ' aria-label="Hizb ' + n + (tk ? ' — ' + t('réservé') : mine ? ' — ' + t('Votre hizb') : '') + '">' + n + '</button>'; }).join('') + '</div></div>';
  }
  function ramadanHome() {
    const T = times();
    return '<section class="section ramadan-block" aria-labelledby="s-ram"><div class="container">' +
      G.sectionHead('', t('Ramadan Moubarak'), '<span id="s-ram">' + t('Le Ramadan avec Radio Gazelle') + '</span>', t('Horaires, programmes spéciaux, recettes et solidarité.'), '') +
      '<div class="ram-grid">' +
      '<div class="ram-card"><h3>' + ic('clock') + t('Aujourd’hui à Marseille') + '</h3><div class="ram-count"><div><b>' + hhmm(T.fajr - 10) + '</b><span>' + t('Imsak') + '</span></div><div><b>' + hhmm(T.maghrib) + '</b><span>' + t('Iftar') + '</span></div></div>' +
      '<p>' + t('Imsakiya de Marseille : les horaires du mois, à imprimer.') + '</p><button class="btn btn-gold btn-sm" data-action="print-cal">' + ic('printer') + t('Imprimer l’imsakiya') + '</button></div>' +
      '<div class="ram-card"><h3>' + ic('radio') + t('Grille spéciale Ramadan') + '</h3><ul class="ram-rows">' + D.GRILLE_RAMADAN.map((g) => '<li><span>' + esc(L(g, 't')) + '</span><time>' + esc(g.h) + '</time></li>').join('') + '</ul></div>' +
      '<div class="ram-card"><h3>' + ic('utensils') + t('La recette du ftour') + '</h3><p><b>' + t('Chorba frik') + '</b> · ' + t('la soupe de blé vert concassé, agneau, tomate et coriandre.') + '</p>' +
      '<p class="small">' + t('Demain : bourek à la viande. Puis harira et msemen.') + '</p><button class="btn btn-gold btn-sm" data-action="toast" data-msg="' + esc(t('Recette complète : à fournir par la radio')) + '">' + t('Voir la recette') + '</button></div>' +
      '<div class="ram-card"><h3>' + ic('handHeart') + t('Iftars solidaires') + '</h3><ul class="ram-rows">' + D.IFTARS.map((x) => '<li><span>' + esc(L(x, 'n')) + ' (' + esc(arrLabel(x.arr)) + ')</span><time>' + esc(L(x, 'h').split(' · ')[1]) + '</time></li>').join('') + '</ul>' +
      '<a class="btn btn-gold btn-sm" href="#/marseille-maghreb" data-anchor="carte">' + ic('map') + t('Voir sur la carte') + '</a></div>' +
      '<div class="ram-card"><h3>' + ic('euro') + t('Zakat al-Fitr') + '</h3><p>' + t('Montant 2027 : [annoncé par les instances religieuses]') + '</p><p class="small">' + t('Associations partenaires : Solidarité Nord, Réussir Ensemble, Femmes d’ici et d’ailleurs.') + '</p>' +
      '<button class="btn btn-gold btn-sm" data-action="toast" data-msg="' + esc(t('Paiement simulé dans la maquette')) + '">' + t('Verser ma zakat') + '</button></div>' +
      khatmaCard() +
      '</div></div></section>';
  }
  const AID_F = [['Saha Aïdkoum', 'صحة عيدكم'], ['Mbarek Aouachrkoum', 'مبارك عواشركم'], ['Aïdkom Mabrouk', 'عيدكم مبروك'], ['Aïd Moubarak', 'عيد مبارك']];
  function aidCard() {
    const f = AID_F[S.aid.formula];
    return '<div class="aid-card" data-block="aidcard">' + IC.bigCrescent() + '<div>' + (isAr() ? '<p class="aid-formula" lang="ar">' + f[1] + '</p><p class="aid-ar" lang="fr" dir="ltr">' + esc(f[0]) + '</p>' : '<p class="aid-formula">' + esc(f[0]) + '</p><p class="aid-ar" lang="ar">' + f[1] + '</p>') + '</div>' +
      '<p class="aid-to">' + t('De la part de') + '<b>' + esc(S.aid.name || '…') + '</b></p><p class="aid-sign">' + IC.logoMark() + (isAr() ? 'راديو غزالة · 98 إف إم' : 'Radio Gazelle · 98 FM') + '</p></div>';
  }
  function aidHome() {
    return '<section class="section" id="carte-aid" aria-labelledby="s-aid"><div class="container"><div class="split">' +
      '<div><p class="eyebrow">' + t('Aïd Moubarak !') + '</p><h2 class="h2" id="s-aid">' + t('Envoyez vos vœux de l’Aïd') + '</h2><p class="lead">' + t('Créez votre carte avec votre prénom et partagez-la sur WhatsApp.') + '</p>' +
      '<div class="stack mt-24"><div class="field"><label for="aid-name">' + t('Votre prénom') + '</label><input id="aid-name" class="input" data-input="aid-name" value="' + esc(S.aid.name) + '" maxlength="24"></div>' +
      '<div class="field"><span class="field-label">' + t('Formule') + '</span><div class="chips">' + AID_F.map((f, i) => '<button class="chip" data-action="aid-formula" data-i="' + i + '" aria-pressed="' + (S.aid.formula === i) + '">' + esc(isAr() ? f[1] : f[0]) + '</button>').join('') + '</div></div>' +
      '<div class="row"><button class="btn btn-wa" data-action="toast" data-msg="' + esc(t('Carte prête à partager sur WhatsApp (simulation)')) + '">' + ic('whatsapp') + t('Partager sur WhatsApp') + '</button><button class="btn btn-ghost" data-action="toast" data-msg="' + esc(t('Image téléchargée (simulation)')) + '">' + ic('download') + t('Télécharger') + '</button></div></div></div>' +
      '<div>' + aidCard() + '</div></div></div></section>';
  }
  function departuresBoard(compact) {
    const rows = compact ? D.FERRIES.slice(0, 4) : D.FERRIES;
    return '<div class="departures" id="departs"><div class="dep-head"><p class="dep-title">' + ic('ship') + t('Départs du port de Marseille') + '</p><span class="dep-clock tnum" data-clock>' + G.clock(G.secOfDay()) + '</span></div>' +
      '<div class="dep-scroll"><table class="dep-table"><thead><tr><th>' + t('Heure') + '</th><th>' + t('Destination') + '</th><th class="dep-q">' + t('Quai') + '</th><th>' + t('Statut') + '</th></tr></thead><tbody>' +
      rows.map((f) => '<tr><td class="dep-h">' + esc(f.h) + '</td><td><span class="dep-dest"><b>' + esc(f.d) + '</b><small lang="ar">' + f.ar + '</small></span></td><td class="dep-q">' + esc(f.q) + '</td><td><span class="dep-status ' + f.k + '">' + esc(L(f, 's')) + '</span></td></tr>').join('') +
      '</tbody></table></div></div>';
  }
  function traverseeHome() {
    return '<section class="section" aria-labelledby="s-trav"><div class="container">' +
      G.sectionHead('', t('Saison des traversées'), '<span id="s-trav">' + t('Bon voyage à tous !') + '</span>', t('Les départs du jour, nos conseils et vos dédicaces « Bon voyage ».'), '<a class="link-more" href="#/marseille-maghreb" data-anchor="departs">' + t('Tout sur la traversée') + ' ' + ic('arrowRight') + '</a>') +
      departuresBoard(true) + '</div></section>';
  }
  function matchHome() {
    const msgs = [['Yanis', '13e', 'Allez l’OM ! Le Vélodrome est en feu ce soir'], ['Samir', 'Oran', 'On suit le match à la radio depuis le Maghreb'], ['Nora', '15e', 'Quel but de la tête !'], ['Les chibanis du foyer', 'Belle de Mai', 'Comme en 93 !']];
    return '<section class="section section-tight" aria-labelledby="s-match"><div class="container"><div class="card card-pad">' +
      '<div class="card-head"><h2 class="card-title" id="s-match">' + t('Mur des supporters') + '</h2>' + G.badgeLive() + '</div>' +
      '<div class="grid-4">' + msgs.map((m) => '<div class="dedi"><p class="dedi-head"><b>' + esc(m[0]) + '</b><span>(' + esc(m[1]) + ')</span></p><p class="dedi-msg">« ' + esc(m[2]) + ' »</p></div>').join('') + '</div></div></div></section>';
  }

  function home() {
    let season = '';
    if (S.season === 'ramadan') season = ramadanHome();
    if (S.season === 'aid') season = aidHome();
    if (S.season === 'traversee') season = traverseeHome();
    if (S.season === 'match') season = matchHome();
    return zghHello() + hero() +
      '<section class="section-tight prayer-section" aria-label="' + t('Horaires de prière') + '"><div class="container">' + G.prayerBand() + '</div></section>' +
      season + newsSection() + communitySection() + podcastSection() + agendaSection() + maghrebSection() + listenBand() + supportSection();
  }

  /* ---------- Direct ---------- */
  function direct() {
    return '<section class="page-hero"><div class="container"><p class="eyebrow">' + t('Direct') + '</p>' +
      '<h1>' + t('Nos 4 antennes en direct') + '</h1><p class="lead">' + t('Choisissez votre antenne : vous pouvez zapper à tout moment sans couper la navigation.') + '</p></div></section>' +
      '<section class="section-tight"><div class="container">' + G.regie() + '</div></section>' +
      '<section class="section"><div class="container">' + G.sectionHead('', t('À suivre'), t('Prochainement sur nos antennes'), '', '<a class="link-more" href="#/programmes">' + t('Toute la grille') + ' ' + ic('arrowRight') + '</a>') +
      '<div class="grid-4">' + CH.map((c) => { const n = nextShow(c.id); return '<article class="card show-card" style="' + chStyle(c) + '">' + G.ph(c) +
        '<span class="tag">' + esc(chShort(c)) + '</span><h3>' + esc(G.showTitle(n)) + '</h3><p class="show-when">' + ic('clock') + n.s + ' – ' + n.e + ' · ' + esc(hostLine(n)) + '</p>' +
        '<a class="link-more" href="#/chaine/' + c.id + '">' + t('Voir la chaîne') + ' ' + ic('arrowRight') + '</a></article>'; }).join('') + '</div></div></section>';
  }

  /* ---------- Pages chaînes ---------- */
  function chLive(c) {
    const sh = liveShow(c.id), on = S.ch === c.id && S.playing;
    return '<div class="ch-live" data-block="chlive" data-arg="' + c.id + '"><div class="ch-live-top">' + G.badgeLive() + '<span class="tnum">' + sh.s + ' – ' + sh.e + '</span>' +
      '<span class="listen-count">' + ic('headphones') + '<b data-listeners="' + c.id + '">' + nf(S.listeners[c.id]) + '</b> ' + t('à l’écoute') + '</span></div>' +
      '<div><h2>' + esc(showTitle(sh)) + '</h2><p class="ch-live-desc">' + esc(hostLine(sh)) + ' · ' + esc(showDesc(sh)) + '</p></div>' +
      '<div class="progress" aria-hidden="true"><i data-progress="' + c.id + '" style="transform:scaleX(' + (progress(sh) / 100).toFixed(4) + ')"></i></div>' +
      '<div class="ch-live-actions"><button class="btn btn-primary btn-lg" data-action="play" data-ch="' + c.id + '">' + G.playIcon(on) + (on ? t('Pause') : t('Écouter le direct')) + '</button>' +
      '<button class="btn btn-ghost btn-lg" data-action="whatsapp-studio" data-ch="' + c.id + '">' + ic('whatsapp') + t('Écrire au studio') + '</button></div></div>';
  }
  function frise(c) {
    const list = D.SCHEDULE[c.id], W = 130, start = 6 * 60, m = minOfDay();
    const x = (min) => (min - start) / 60 * W;
    let hours = '';
    for (let h = 6; h <= 24; h += 1) hours += '<span style="left:' + (x(h * 60) + (h === 6 ? 18 : 0)) + 'px">' + (h === 24 ? '00' : G.pad(h)) + ':00</span>';
    const items = list.map((e, i) => {
      const s = toMin(e.s), en = toMin(e.e), live = m >= s && m < en, past = m >= en;
      return '<button class="frise-item' + (live ? ' is-live' : '') + (past ? ' is-past' : '') + '" style="left:' + (x(s) + 3) + 'px;width:' + (x(en) - x(s) - 6) + 'px" data-action="pg-open" data-ch="' + c.id + '" data-i="' + i + '">' +
        '<b>' + esc(showTitle(e)) + '</b><span>' + e.s + ' – ' + e.e + '</span><span>' + esc(hostLine(e)) + '</span></button>';
    }).join('');
    const now = m >= start ? '<span class="now-line" data-now-line data-scale="' + W + '" style="left:' + x(m) + 'px" data-label="' + hhmm(m) + '"></span>' : '';
    return '<div class="frise-wrap" data-block="frise" data-arg="' + c.id + '" data-scroll-now><div class="frise" style="width:' + (x(24 * 60) + 20) + 'px"><div class="frise-hours">' + hours + '</div>' + items + now + '</div></div>';
  }
  const FEATURED = { '98fm': [1, 6, 7], solidarite: [1, 2, 4], musique: [3, 4, 5], debats: [2, 4, 7] };
  function featured(c) {
    return '<div class="grid-3">' + FEATURED[c.id].map((i) => { const e = D.SCHEDULE[c.id][i]; return '<article class="card show-card">' + G.ph(c, null, '', e.type) +
      '<h3>' + esc(e.t) + '</h3><p class="show-when">' + ic('clock') + t('Du lundi au vendredi') + ' · ' + e.s + ' – ' + e.e + '</p><p class="muted small">' + esc(e.d) + '</p>' +
      '<button class="btn btn-ghost btn-sm" data-action="remind-show" data-key="' + c.id + '-' + i + '" aria-pressed="' + !!S.reminders[c.id + '-' + i] + '">' + ic('bell') + (S.reminders[c.id + '-' + i] ? t('Rappel activé') : t('Me rappeler')) + '</button></article>'; }).join('') + '</div>';
  }
  function hosts(c) {
    return '<div class="hosts">' + D.HOSTS[c.id].map((h) => '<article class="card host">' + G.avatar(c, h.n) + '<b>' + esc(h.n) + '</b><span>' + esc(h.r) + '</span></article>').join('') + '</div>';
  }
  function chPodcasts(c) {
    const list = D.PODCASTS.filter((p) => p.ch === c.id);
    return '<div class="grid-3">' + list.slice(0, 3).map(G.podCard).join('') + '</div>';
  }
  function waCta(c) {
    return '<div class="wa-cta"><div><h3>' + t('Une question, une dédicace, un témoignage ?') + '</h3><p class="muted">' + t('Écrivez directement au studio') + ' ' + c.studio + ' ' + t('sur WhatsApp, en français, en arabe ou en tamazight.') + '</p></div>' +
      '<button class="btn btn-wa btn-lg" data-action="whatsapp-studio" data-ch="' + c.id + '">' + ic('whatsapp') + t('Écrire au studio') + '</button></div>';
  }

  /* Modules signature */
  function memoire() {
    const m = D.MEMOIRE[S.mem], c = chById('98fm');
    return '<div class="memoire" data-block="memoire"><div class="mem-line" role="tablist" aria-label="Frise des témoignages">' +
      D.MEMOIRE.map((x, i) => '<button class="mem-step" role="tab" aria-selected="' + (i === S.mem) + '" data-action="mem" data-i="' + i + '"><i></i>' + esc(x.y) + '</button>').join('') + '</div>' +
      '<div class="mem-detail" role="tabpanel">' + G.avatar(c, m.who.split(',')[0], 'mem-avatar') +
      '<div><p class="eyebrow">' + esc(m.y) + ' · ' + esc(m.t) + '</p><p class="mem-quote">' + esc(m.q) + '</p><p class="mem-who">' + esc(m.who) + '</p>' +
      '<button class="btn btn-primary mt-16" data-action="toast" data-msg="Témoignage audio : son simulé dans la maquette">' + ic('play', 'ic-play') + 'Écouter le témoignage · ' + esc(m.dur) + '</button></div></div></div>';
  }
  function mod98() {
    const c = chById('98fm');
    return '<section class="section" aria-labelledby="s-mem"><div class="container">' +
      '<div class="module-head" style="' + G.chStyle(c) + '"><span class="module-ic">' + ic('feather') + '</span><div><p class="eyebrow">' + t('Module signature') + '</p><h2 class="h2" id="s-mem">Mémoire des Chibanis</h2></div></div>' +
      '<p class="lead" style="margin:-6px 0 18px">' + t('Les anciens racontent leur Marseille, des années 1950 à aujourd’hui : le port de la Joliette, Belsunce, la Porte d’Aix…') + '</p>' +
      memoire() +
      '<div class="grid-3 mt-24">' +
      '<article class="word-card"><p class="eyebrow">Le mot du jour</p>' +
      '<div><p class="word-big">Mrehba</p><p class="word-native ar" lang="ar">مرحبا</p><p class="muted">Darija · « Bienvenue » — <i>Mrehba bikoum f Radio Gazelle !</i></p></div>' +
      '<button class="btn btn-ghost btn-sm" data-action="pronounce" data-w="Mrehba">' + ic('volume') + 'Écouter la prononciation</button>' +
      '<hr style="border:0;border-top:1px solid var(--line);margin:6px 0"><div><p class="word-big">Azul</p><p class="word-native tif" lang="zgh">ⴰⵣⵓⵍ</p><p class="muted">Tamazight · « Bonjour » — <i>Azul fell-awen !</i></p></div>' +
      '<button class="btn btn-ghost btn-sm" data-action="pronounce" data-w="Azul">' + ic('volume') + 'Écouter la prononciation</button></article>' +
      '<article class="proverb-card"><p class="eyebrow">Le proverbe du jour</p><p class="proverb-ar" lang="ar">اللي ما عندو كبير، يشريلو كبير</p>' +
      '<p class="proverb-tr">Elli ma 3andou kbir, ychrilou kbir</p><p class="proverb-fr">« Qui n’a pas d’ancien doit s’en trouver un » : la sagesse des anciens n’a pas de prix.</p>' +
      '<div class="row"><button class="btn btn-outline btn-sm" data-action="toast" data-msg="Carte du proverbe prête à partager (simulation)">' + ic('share') + 'Partager la carte</button><span class="xs muted">Proverbe à valider par la radio</span></div></article>' +
      '<article class="card card-pad stack" style="align-content:start"><p class="eyebrow">Les contes de Djeha</p><h3 class="h3">Des histoires du Maghreb pour les enfants… et les parents</h3>' +
      D.PODCASTS.filter((p) => p.show === 'Les contes de Djeha').map((p) => '<a class="row" href="#/podcasts/' + p.id + '" style="padding:12px;border-radius:14px;background:var(--surface-2)"><span class="play-btn" style="width:44px;height:44px">' + ic('play', 'ic-play') + '</span><span><b>' + esc(p.t) + '</b><br><span class="muted small">' + p.dur + ' min · dès 4 ans</span></span></a>').join('') +
      '<p class="muted small">Chaque mercredi à 16 h et en podcast.</p></article></div></div></section>';
  }
  function modSolidarite() {
    const c = chById('solidarite');
    return '<section class="section" aria-labelledby="s-droits"><div class="container">' +
      '<div class="module-head" style="' + chStyle(c) + '"><span class="module-ic">' + ic('scale') + '</span><div><p class="eyebrow">' + t('Module signature') + '</p><h2 class="h2" id="s-droits">Vos droits, vos démarches</h2></div></div>' +
      '<div class="split"><div class="accordion">' + D.DROITS.map((d, i) => '<div class="acc-item"><button class="acc-btn" data-action="acc" aria-expanded="' + (i === 0) + '" aria-controls="acc-' + i + '">' + esc(d.q) + ic('chevronDown') + '</button><div class="acc-panel" id="acc-' + i + '"' + (i === 0 ? '' : ' hidden') + '>' + esc(d.a) + '</div></div>').join('') + '</div>' +
      '<aside class="card card-pad sticky-side"><h3 class="card-title">' + ic('calendar') + ' Permanences juridiques gratuites</h3><div class="list-rows mt-8">' +
      D.PERMANENCES.map((p) => '<div class="list-row"><span><b>' + p.j + ' · ' + p.h + '</b><br><span class="muted small">' + esc(p.l) + ' — ' + esc(p.s) + '</span></span></div>').join('') +
      '</div><button class="btn btn-primary btn-block mt-16" data-action="toast" data-msg="Demande de rendez-vous envoyée (simulation)">Prendre rendez-vous</button></aside></div>' +
      '<div class="board-cols mt-32"><div class="board-col need"><h3>' + ic('handHeart') + 'J’ai besoin d’aide</h3>' + D.ENTRAIDE.besoin.map((p) => '<div class="post"><b>' + esc(p.t) + '</b><span>' + esc(p.p) + ' · ' + esc(p.ago) + '</span></div>').join('') +
      '<button class="btn btn-ghost btn-sm mt-16" data-action="entraide" data-k="besoin">' + ic('plus') + 'Publier une demande</button></div>' +
      '<div class="board-col help"><h3>' + ic('users') + 'Je veux aider</h3>' + D.ENTRAIDE.aide.map((p) => '<div class="post"><b>' + esc(p.t) + '</b><span>' + esc(p.p) + ' · ' + esc(p.ago) + '</span></div>').join('') +
      '<button class="btn btn-ghost btn-sm mt-16" data-action="entraide" data-k="aide">' + ic('plus') + 'Proposer mon aide</button></div></div>' +
      '<div class="grid-2 mt-32"><div class="card card-pad"><h3 class="card-title">' + ic('briefcase') + ' Emploi & formations</h3><div class="list-rows mt-8">' +
      D.EMPLOIS.map((e) => '<div class="list-row"><span><b>' + esc(e.t) + '</b><br><span class="muted small">Marseille ' + esc(e.l) + '</span></span><span class="badge">' + esc(e.c) + '</span></div>').join('') + '</div></div>' +
      '<div class="card card-pad"><h3 class="card-title">' + ic('landmark') + ' Consulats à Marseille</h3><div class="list-rows mt-8">' +
      D.CONSULATS.map((x) => '<div class="list-row"><span><b>' + esc(x.p) + '</b><br><span class="muted small">' + esc(x.n) + '</span></span><button class="btn btn-ghost btn-sm" data-action="toast" data-msg="Fiche pratique : adresse et horaires à compléter">Infos pratiques</button></div>').join('') + '</div></div></div>' +
      '</div></section>';
  }
  function modMusique() {
    const c = chById('musique'), np = D.NOW_PLAYING.musique;
    const trend = (tr) => tr === 'new' ? '<span class="trend new">Nouveau</span>' : tr === '=' ? '<span class="trend eq">=</span>' : tr[0] === '+' ? '<span class="trend up">' + ic('trendUp') + tr + '</span>' : '<span class="trend down">' + ic('trendDown') + tr.slice(1) + '</span>';
    return '<section class="section" aria-labelledby="s-top"><div class="container">' +
      '<div class="np-big" style="' + chStyle(c) + '"><span class="cover np-big-cover">' + IC.logoMark() + '</span><div><p class="np-big-label">' + G.badgeLive() + '<span>Titre en cours sur Gazelle Musique</span></p>' +
      '<h3>' + esc(np.a) + ' — ' + esc(np.t) + '</h3><div class="history">' + np.prev.map((p) => '<div class="history-row"><time>' + p[0] + '</time><span>' + esc(p[1]) + ' — ' + esc(p[2]) + '</span><span class="history-links"><a href="#" data-action="toast" data-msg="Lien d’écoute simulé" aria-label="Écouter sur une plateforme">' + ic('music') + '</a><a href="#" data-action="toast" data-msg="Clip : lien simulé" aria-label="Voir le clip">' + ic('youtube') + '</a></span></div>').join('') + '</div></div></div>' +
      '<div class="split mt-32"><div><div class="module-head" style="' + chStyle(c) + '"><span class="module-ic">' + ic('trophy') + '</span><div><p class="eyebrow">' + t('Module signature') + '</p><h2 class="h2" id="s-top">Top Gazelle</h2></div></div>' +
      '<p class="muted" style="margin:-8px 0 14px">Raï, chaâbi, rap marseillais, gnawa, kabyle, malouf : c’est toi qui votes, chaque semaine.</p>' +
      '<div class="top-list" style="' + chStyle(c) + '">' + D.TOP.map((x, i) => '<div class="top-row"><span class="top-rank">' + (i + 1) + '</span><span class="np-cover">' + ic('music') + '</span><span class="top-title"><b>' + esc(x.t) + '</b><span>' + esc(x.a) + '</span></span>' + trend(x.tr) +
        '<button class="vote-btn" data-action="top-vote" data-i="' + i + '" aria-pressed="' + !!S.votes['top' + i] + '">' + ic('thumbsUp') + '<span>' + nf(S.top[i]) + '</span></button></div>').join('') + '</div></div>' +
      '<aside class="sticky-side"><h2 class="h3">Talents des quartiers</h2><p class="muted small mt-8">Dépose ton son, la communauté vote, le gagnant passe à l’antenne.</p>' +
      '<div class="stack mt-16" style="' + chStyle(c) + '">' + D.TALENTS.map((x, i) => '<article class="card talent">' + G.avatar(c, x.n) + '<div><b>' + esc(x.n) + '</b><p class="muted">' + esc(x.g) + ' · ' + esc(x.arr) + '</p>' +
        '<button class="vote-btn mt-8" data-action="talent-vote" data-i="' + i + '" aria-pressed="' + !!S.votes['tal' + i] + '">' + ic('heart') + '<span>' + nf(S.talents[i]) + '</span></button></div></article>').join('') + '</div>' +
      '<div class="drop-zone mt-16">' + ic('upload') + '<b>Dépose ton son</b><span class="muted small">MP3 ou WAV, 4 min max. Tu dois avoir entre 15 et 25 ans.</span><button class="btn btn-primary btn-sm" data-action="upload-son">Choisir un fichier</button></div></aside></div>' +
      '</div></section>';
  }
  function debateQuestions() {
    const qs = S.questions.slice().sort((a, b) => b.v - a.v);
    return '<div class="questions" data-block="questions">' + qs.map((q, i) => '<article class="question' + (i === 0 ? ' is-top' : '') + '">' +
      '<button class="q-vote" data-action="q-vote" data-id="' + q.id + '" aria-pressed="' + !!S.votes['q' + q.id] + '" aria-label="Soutenir la question de ' + esc(q.n) + '">' + ic('arrowUp') + '<span>' + q.v + '</span></button>' +
      '<div><p class="q-text">' + esc(q.t) + '</p><p class="q-meta"><span>' + esc(q.n) + ' (' + esc(q.p) + ')</span>' + (i === 0 ? '<span class="badge badge-gold">' + ic('mic') + 'Prochaine question à l’antenne</span>' : '') + (q.mine ? '<span class="badge">Votre question</span>' : '') + '</p></div></article>').join('') + '</div>';
  }
  function modDebats() {
    const c = chById('debats');
    return '<section class="section" aria-labelledby="s-deb"><div class="container">' +
      '<div class="module-head" style="' + chStyle(c) + '"><span class="module-ic">' + ic('megaphone') + '</span><div><p class="eyebrow">' + t('Module signature') + '</p><h2 class="h2" id="s-deb">Débat en direct · L’Agora</h2></div></div>' +
      '<p class="lead" style="margin:-6px 0 20px">« Transmettre l’arabe et le tamazight à nos enfants » — avec Leïla Mansouri, jusqu’à 14 h 30.</p>' +
      '<div class="debate-live" style="' + chStyle(c) + '"><div class="card card-pad"><div class="card-head"><h3 class="card-title">Sondage en temps réel</h3>' + G.badgeLive() + '</div>' +
      G.poll('debate', D.DEBATE.q, D.DEBATE.o.map((o) => o.t), S.debate, { always: true, color: c.color }) + '</div>' +
      '<div class="card card-pad"><div class="card-head"><h3 class="card-title">Vos questions à l’antenne</h3><span class="muted small">Les plus soutenues remontent</span></div>' + debateQuestions() +
      '<form class="ask-form" data-form="ask"><label class="visually-hidden" for="ask-q">Votre question</label><input id="ask-q" class="input" placeholder="Posez votre question à l’invitée…" maxlength="140" required><button class="btn btn-accent" style="' + chStyle(c) + '">' + ic('send') + 'Envoyer</button></form></div></div>' +
      '<div class="split mt-32"><div class="card card-pad"><h3 class="card-title">' + ic('thumbsUp') + ' Votez pour le sujet de la semaine prochaine</h3><div class="mt-16">' +
      G.poll('next', '', D.DEBATE.next.map((o) => o.t), S.nextTopics, { color: c.color }) + '</div></div>' +
      '<div class="card card-pad"><p class="eyebrow">' + ic('mic') + 'La tribune des associations</p><h3 class="h3">Aujourd’hui : Racines & Avenir</h3><p class="muted mt-8">« Nous donnons des cours d’arabe et de tamazight aux enfants du 1er arrondissement, chaque samedi. Venez nous rencontrer ! »</p>' +
      '<p class="small mt-8"><b>Malika Ferhat</b> reçoit une association chaque jour à 11 h.</p><button class="btn btn-ghost btn-sm mt-16" data-action="toast" data-msg="Formulaire de candidature : simulé">' + ic('plus') + 'Présenter mon association</button></div></div>' +
      assosBlock() + '</div></section>';
  }
  function assosBlock() {
    const domains = ['all', 'Culture', 'Solidarité', 'Femmes', 'Éducation', 'Sport'];
    const assos = D.ASSOCIATIONS.filter((a) => S.assoDom === 'all' || a.dom === S.assoDom);
    return '<div data-block="assos"><div class="section-head mt-32" style="margin-bottom:14px"><div><p class="eyebrow">Annuaire</p><h2 class="h2">Les associations de Marseille</h2></div>' +
      '<div class="chips" role="group" aria-label="Filtrer par domaine">' + domains.map((d) => '<button class="chip" data-action="asso-dom" data-v="' + d + '" aria-pressed="' + (S.assoDom === d) + '">' + (d === 'all' ? 'Toutes' : d) + '</button>').join('') + '</div></div>' +
      '<div class="assos">' + assos.map((a) => '<article class="card asso"><div class="asso-top"><span class="asso-logo">' + esc(initials(a.n)) + '</span><div><b>' + esc(a.n) + '</b><p class="muted small">' + esc(a.dom) + ' · ' + esc(a.arr) + '</p></div></div>' +
        '<p class="small">' + esc(a.d) + '</p><p class="asso-next">' + ic('calendar') + esc(a.next) + '</p><div class="row"><button class="btn btn-ghost btn-sm" data-action="toast" data-msg="Fiche association : page à maquetter en V2">Fiche</button><button class="btn btn-ghost btn-sm" data-action="toast" data-msg="Message envoyé à l’association (simulation)">' + ic('mail') + 'Contact</button></div></article>').join('') + '</div>' +
      '</div>';
  }
  const MODULES = { '98fm': mod98, solidarite: modSolidarite, musique: modMusique, debats: modDebats };

  function channel(id) {
    const c = chById(id);
    return '<section class="page-hero ch-hero" style="' + chStyle(c) + '"><div class="container"><div>' +
      '<nav class="breadcrumb" aria-label="Fil d’Ariane"><a href="#/">' + t('Accueil') + '</a>' + ic('chevronRight') + '<a href="#/direct">' + t('Direct') + '</a>' + ic('chevronRight') + '<span>' + esc(chName(c)) + '</span></nav>' +
      '<p class="ch-kicker">' + t('Studio') + ' ' + c.studio + ' · ' + esc(c.kind) + '</p><h1>' + esc(chName(c)) + '</h1><p class="ch-theme">' + esc(chTheme(c)) + '</p><p class="ch-pitch">' + esc(c.pitch) + '</p></div>' +
      chLive(c) + '</div></section>' +
      '<section class="section-tight"><div class="container">' + G.sectionHead('', t('Aujourd’hui'), t('Aujourd’hui sur') + ' ' + esc(chName(c)), '', '<a class="link-more" href="#/programmes">' + t('Toute la grille') + ' ' + ic('arrowRight') + '</a>') + frise(c) + '</div></section>' +
      MODULES[id]() +
      '<section class="section section-alt"><div class="container">' + G.sectionHead('', t('À ne pas manquer'), t('Émissions phares'), '', '') + featured(c) + '</div></section>' +
      '<section class="section"><div class="container">' + G.sectionHead('', t('L’équipe'), t('Les voix de') + ' ' + esc(chShort(c)), '', '') + hosts(c) + '</div></section>' +
      '<section class="section-tight"><div class="container">' + G.sectionHead('', t('Réécouter'), t('Derniers podcasts'), '', '<a class="link-more" href="#/podcasts">' + t('Tous les podcasts') + ' ' + ic('arrowRight') + '</a>') + chPodcasts(c) + '</div></section>' +
      '<section class="section"><div class="container">' + waCta(c) + '</div></section>';
  }
  function frOnly() {
    return '<div class="container"><p class="fr-only-note">' + ic('languages') + '<span class="ar" lang="ar">هذه الصفحة متوفرة حاليًا بالفرنسية فقط.</span><span lang="fr" dir="ltr">Cette page est pour l’instant en français.</span></p></div>';
  }

  /* Une ligne par antenne : toute la ligne lance (ou met en pause) l'antenne */
  function antRow(c) {
    const sh = liveShow(c.id), active = c.id === S.ch, on = active && S.playing, np = G.npParts(G.nowPlaying(c.id));
    return '<li class="ant' + (active ? ' is-active' : '') + '" style="' + chStyle(c) + '">' +
      '<button class="round-btn ant-play' + (on ? ' is-on' : '') + '" data-action="play" data-ch="' + c.id + '" aria-label="' + esc(G.listenLabel(c)) + '">' + G.playIcon(on) + '</button>' +
      '<div class="ant-body">' + G.chLabel(c, chTheme(c)) +
      '<p class="ant-show"><b>' + esc(showTitle(sh)) + '</b><span>' + esc(hostLine(sh)) + '</span></p>' +
      '<p class="ant-np">' + (np ? ic('music') + '<span>' + esc(np.a) + ' — ' + esc(np.t) + '</span>' : ic('mic') + '<span>' + esc(showDesc(sh)) + '</span>') + '</p>' +
      '<div class="ant-prog"><div class="progress" aria-hidden="true"><i data-progress="' + c.id + '" style="transform:scaleX(' + (progress(sh) / 100).toFixed(4) + ')"></i></div><span class="tnum">' + sh.s + ' – ' + sh.e + '</span></div></div>' +
      '<div class="ant-side">' + (on ? '<span class="live-onair">' + G.eq() + t('En écoute') + '</span>' : G.badgeLive()) +
      '<span class="listen-count">' + ic('headphones') + '<b data-listeners="' + c.id + '">' + nf(S.listeners[c.id]) + '</b></span></div></li>';
  }
  function antennas() {
    return '<div class="antennas" data-block="antennas"><div class="antennas-head"><h2 class="antennas-title" id="s-lives">' + t('Choisissez votre antenne') + '</h2>' +
      '<span class="antennas-total">' + ic('headphones') + '<b data-total>' + nf(G.totalListeners()) + '</b> ' + t('à l’écoute') + '</span></div>' +
      '<ul class="ant-list">' + CH.map(antRow).join('') + '</ul>' +
      '<p class="antennas-foot">' + ic('info') + '<span>' + t('Le son continue pendant que vous naviguez.') + '<span class="keys-hint"> ' + t('Touches 1 à 4 pour changer d’antenne.') + '</span></span></p></div>';
  }

  function listenBand() {
    const pf = [
      ['fm', '98 FM', 'À Marseille et alentours', 'radio'], ['ic', t('Site web'), 'Sur ordinateur et mobile', 'monitor'],
      ['ic', t('Application'), 'À installer sur votre téléphone', 'smartphone'], ['ic', t('Enceintes connectées'), '« Écoute Radio Gazelle »', 'speaker'],
      ['wa', t('WhatsApp'), 'Rejoignez notre chaîne', 'whatsapp']
    ];
    return '<section class="section-tight" aria-labelledby="s-listen"><div class="container"><div class="listen-band">' +
      '<div><p class="eyebrow">' + t('Écoutez-nous partout') + '</p><h2 class="h3" id="s-listen">' + t('Sur la FM, en ligne et dans votre poche') + '</h2></div>' +
      '<div class="platforms">' + pf.map((p) => '<button class="platform" data-action="' + (p[3] === 'smartphone' ? 'install-app' : 'toast') + '" data-msg="' + esc(t('Lien simulé dans la maquette')) + '">' +
        '<span class="pf-ic ' + p[0] + '">' + (p[0] === 'fm' ? '98' : ic(p[3])) + '</span><b>' + esc(p[1]) + '</b><span>' + esc(t(p[2])) + '</span></button>').join('') + '</div></div></div></section>';
  }

  Object.assign(G, { seasonBanner, home, direct, channel, frise, chLive, wall, debateQuestions, departuresBoard, aidCard, AID_F, frOnly, ramadanHome, memoire, khatmaCard,
    podcastSection, agendaSection, donHome, assosBlock, antennas });
})(window.GZ);

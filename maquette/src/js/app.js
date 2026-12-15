/* Application : rendu, routeur, actions, clavier, horloge simulée, adhan. */
(function (G) {
  'use strict';
  const { D, t, L, nf, $, $$, isAr, hhmm, clock, hms, dur, S, nowAbs, secOfDay, minOfDay, setSimTime, simDate, times, nextPrayer,
    SALAT, pName, CH, chById, chStyle, chName, chShort, liveShow, heardShow, nextShow, progress, showTitle, toMin, nowPlaying, ic } = G;
  const html = document.documentElement;
  const A = G.A;
  const toast = (m, i) => G.toast(m, i);
  const reduced = () => S.noMotion || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ======================= Routes ======================= */
  const ROUTES = {
    '': () => G.home(),
    direct: () => G.direct(),
    chaine: (a) => G.channel(CH.some((c) => c.id === a) ? a : '98fm'),
    programmes: () => G.programmes(),
    priere: () => G.priere(),
    communaute: () => G.communaute(),
    podcasts: (a) => (a ? G.episode(a) : G.podcasts()),
    'marseille-maghreb': () => G.maghreb(),
    soutenir: () => G.soutenir(),
    annonceurs: () => G.annonceurs(),
    'a-propos': () => G.apropos(),
    'design-system': () => G.designSystem()
  };
  const TRANSLATED = { '': 1, direct: 1 };
  const TITLES = { direct: 'Direct', programmes: 'Programmes', priere: 'Horaires de prière', communaute: 'Communauté', podcasts: 'Podcasts',
    'marseille-maghreb': 'Marseille & Maghreb', soutenir: 'Soutenir', annonceurs: 'Annonceurs', 'a-propos': 'À propos', 'design-system': 'Design system' };
  function parseHash() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const r = ROUTES[parts[0]] ? parts[0] : '';
    return { r, a: parts[1] };
  }
  function pageTitle() {
    const { r, a } = parseHash();
    let p = '';
    if (r === 'chaine') p = chName(chById(a));
    else if (r === 'podcasts' && a) { const x = D.PODCASTS.find((y) => y.id === a); p = x ? G.podTitle(x) : t('Podcasts'); }
    else if (TITLES[r]) p = t(TITLES[r]);
    return (p ? p + ' · ' : '') + 'Radio Gazelle 98 FM Marseille';
  }
  function mainHtml() {
    const { r, a } = parseHash();
    const page = () => ROUTES[r](a);
    if (isAr() && !TRANSLATED[r]) return G.frOnly() + '<div lang="fr" dir="ltr" data-fr-only>' + G.withLang('fr', page) + '</div>';
    return page();
  }

  /* ======================= Rendu ======================= */
  const set = (id, h) => { const el = document.getElementById(id); if (el) el.innerHTML = G.typo(h); };
  function applyRoot() {
    html.lang = S.lang;
    html.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    html.dataset.season = S.season;
    html.dataset.theme = S.theme;
    const b = document.body;
    b.classList.toggle('is-playing', S.playing);
    b.classList.toggle('is-facile', S.facile);
    b.classList.toggle('is-ducked', S.ducked);
    b.classList.toggle('is-muted', S.muted);
    b.classList.toggle('no-motion', !!S.noMotion);
    const skip = $('.skip-link');
    if (skip) skip.textContent = t('Aller au contenu');
  }
  function renderShell() {
    set('s-utility', G.utility());
    set('s-header', G.header());
    set('s-ticker', G.ticker());
    set('s-season', G.seasonBanner());
    set('s-footer', G.footer());
    set('s-mini', G.mini());
    set('s-tabbar', G.tabbar());
  }
  function renderMain(opts) {
    opts = opts || {};
    const y = window.scrollY, fs = opts.keepScroll ? focusSignature() : null;
    const main = $('#main');
    main.innerHTML = G.typo(mainHtml());
    afterRender(main);
    syncZone();
    document.title = pageTitle();
    if (opts.keepScroll) { window.scrollTo(0, y); restoreFocus(fs); }
  }
  function renderAll(opts) {
    opts = opts || {};
    const fs = focusSignature(), y = window.scrollY;
    G.I.setLang(S.lang);
    applyRoot();
    renderShell();
    renderMain();
    if (S.fpOpen) renderFp();
    if (DR.name) renderDrawer();
    if (M.name && M.name !== 'adhan') renderModal();
    if (A.open) renderAdhan();
    renderFacile();
    renderDemo();
    syncInert();
    syncZone();
    if (opts.keepScroll) window.scrollTo(0, y);
    restoreFocus(fs);
  }
  /* La zone « horizon » couvre le haut de la page jusqu'au bas de l'en-tête de page */
  let zoneRO = null, zoneHero = null, pageVT = null;
  function syncZone() {
    const z = document.getElementById('zone');
    if (!z) return;
    z.classList.toggle('is-home', parseHash().r === '');
    const top = z.parentElement.getBoundingClientRect().top;
    const hero = $('#main .hero, #main .page-hero');
    z.classList.toggle('is-photo', !!(hero && hero.classList.contains('has-photo')));
    const h = hero ? hero.getBoundingClientRect().bottom - top : $('#main').getBoundingClientRect().top - top + 220;
    const v = Math.max(200, Math.round(h)) + 'px';
    if (z.style.height !== v) z.style.height = v;
    if (zoneRO && hero !== zoneHero) {
      if (zoneHero) zoneRO.unobserve(zoneHero);
      if (hero) zoneRO.observe(hero);
      zoneHero = hero;
    }
  }
  function initZone() {
    const z = document.getElementById('zone');
    if (!z) return;
    if ('ResizeObserver' in window) {
      zoneRO = new ResizeObserver(() => syncZone());
      zoneRO.observe($('.app'));
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => es.forEach((e) => z.classList.toggle('is-off', !e.isIntersecting))).observe(z);
    }
    let pending = false;
    const onScroll = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; html.classList.toggle('is-scrolled', window.scrollY > 6); });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncZone);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncZone);
    onScroll();
    syncZone();
  }
  function afterRender(scope) {
    if (G.FX) G.FX.scan(scope);
    const bars = $$('.bar[data-w]', scope);
    if (bars.length) requestAnimationFrame(() => requestAnimationFrame(() => bars.forEach((b) => { b.style.width = b.dataset.w; })));
    $$('[data-scroll-now]', scope).forEach((el) => {
      const now = el.querySelector('[data-now-line]');
      if (now) el.scrollLeft = Math.max(0, now.offsetLeft - el.clientWidth * 0.3);
    });
  }

  /* Blocs ré-affichables à la volée */
  const pod = (id) => D.PODCASTS.find((p) => p.id === id) || D.PODCASTS[3];
  const debCol = () => chById('debats').color;
  const POLLS = {
    home: () => G.poll('home', L(D.POLL_HOME, 'q'), D.POLL_HOME.o.map((o) => L(o, 't')), S.homePoll),
    debate: () => G.poll('debate', D.DEBATE.q, D.DEBATE.o.map((o) => o.t), S.debate, { always: true, color: debCol() }),
    next: () => G.poll('next', '', D.DEBATE.next.map((o) => o.t), S.nextTopics, { color: debCol() })
  };
  const VOTES = { home: () => S.homePoll, debate: () => S.debate, next: () => S.nextTopics };
  const BLOCKS = {
    regie: () => G.regie(), prayerband: () => G.prayerBand(), ramcounters: () => G.ramadanCounters(),
    antennas: () => G.antennas(),
    poll: (k) => POLLS[k](), wall: () => G.wall(S.dedicaces),
    chlive: (id) => G.chLive(chById(id)), frise: (id) => G.frise(chById(id)),
    memoire: () => G.memoire(), questions: () => G.debateQuestions(), aidcard: () => G.aidCard(), khatma: () => G.khatmaCard(),
    homepod: () => G.podcastSection(), agenda: () => G.agendaSection(), donhome: () => G.donHome(), assos: () => G.assosBlock(),
    pg: () => G.pgDesktop(), pgm: () => G.pgMobile(),
    pthero: () => '<ol class="pt-list" data-block="pthero" aria-label="Horaires du jour">' + G.ptItems() + '</ol>',
    perprayer: () => '<div class="per-prayer mt-8" data-block="perprayer">' + G.perPrayer() + '</div>',
    arrmap: () => G.arrMap(), arrpanel: () => G.arrPanel(), vocal: () => G.vocalStudio(), comagenda: () => G.comAgenda(),
    quiz: () => '<div class="quiz-opts" data-block="quiz">' + G.quizOpts() + '</div>',
    podgrid: () => G.podResults(), don: () => G.donCard(),
    epplayer: (id) => G.episodeBody(pod(id)),
    chapters: (id) => '<div class="chapters" data-block="chapters" data-arg="' + id + '">' + G.chaptersHtml(pod(id)) + '</div>',
    transcript: (id) => G.transcriptHtml(pod(id)),
    fpmain: () => G.fpMain(), fpside: () => G.fpSide(), fppanel: () => G.fpPanel(), fpcontrols: () => G.fpControls()
  };
  const SCROLLERS = '.pg-scroll,.frise-wrap,.carousel,.fp-panel,.fp-main,.cal-wrap,.transcript';
  function refresh(name, arg) {
    $$('[data-block="' + name + '"]').forEach((el) => {
      if (arg != null && el.dataset.arg !== String(arg)) return;
      const make = () => BLOCKS[name](el.dataset.arg);
      const str = el.closest('[data-fr-only]') ? G.withLang('fr', make) : make();
      const tpl = document.createElement('template');
      tpl.innerHTML = G.typo(str.trim());
      const nu = tpl.content.firstElementChild;
      if (!nu) return;
      const hadFocus = el.contains(document.activeElement), fs = hadFocus ? focusSignature() : null;
      const olds = [el].concat($$(SCROLLERS, el)).map((x) => [x.scrollTop, x.scrollLeft]);
      el.replaceWith(nu);
      const news = [nu].concat($$(SCROLLERS, nu));
      news.forEach((x, i) => { if (olds[i]) { x.scrollTop = olds[i][0]; x.scrollLeft = olds[i][1]; } });
      afterRender(nu);
      if (nu.closest('.hero, .page-hero')) syncZone();
      if (hadFocus && !restoreFocus(fs, nu)) { nu.setAttribute('tabindex', '-1'); nu.focus({ preventScroll: true }); }
    });
  }

  /* Focus : on retrouve l'élément équivalent après un ré-affichage */
  function focusSignature() {
    const a = document.activeElement;
    if (!a || a === document.body || a === html) return null;
    if (a.id) return '#' + CSS.escape(a.id);
    const keys = ['action', 'input', 'ch', 'v', 'i', 'k', 'n', 'id', 'key', 'l', 'arr', 'dir', 't'];
    let sel = a.tagName.toLowerCase();
    keys.forEach((k) => { if (a.dataset && a.dataset[k] != null) sel += '[data-' + k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()) + '="' + CSS.escape(a.dataset[k]) + '"]'; });
    if (sel === a.tagName.toLowerCase()) {
      const b = a.closest('[data-block]');
      return b ? '[data-block="' + b.dataset.block + '"]' : null;
    }
    return sel;
  }
  function restoreFocus(sel, scope) {
    if (!sel) return false;
    const root = scope || topLayer() || document;
    let el = null;
    try { el = (root.matches && root.matches(sel)) ? root : root.querySelector(sel); } catch (e) { return false; }
    if (!el && root !== document) { try { el = document.querySelector(sel); } catch (e) { el = null; } }
    if (!el || el.disabled || el.offsetParent === null) return false;
    el.focus({ preventScroll: true });
    return document.activeElement === el;
  }
  function announce(msg) {
    const a = $('#announcer');
    if (!a) return;
    a.textContent = '';
    setTimeout(() => { a.textContent = msg; }, 40);
  }

  /* ======================= Couches : lecteur, tiroir, fenêtre ======================= */
  const M = { name: null, arg: null, ret: null };
  const DR = { name: null, a: null, b: null, ret: null };
  const FP = { ret: null };
  function topLayer() {
    return $('#modal-root .modal') || $('#drawer-root .drawer') || (S.fpOpen ? $('#fp-root .fp') : null) || null;
  }
  function syncInert() {
    const modal = !!M.name, drawer = !!DR.name, fp = S.fpOpen;
    const under = modal || drawer || fp;
    ['.app', '#s-mini', '#s-tabbar'].forEach((s) => { const el = $(s); if (el) el.inert = under; });
    $('#fp-root').inert = modal || drawer;
    $('#drawer-root').inert = modal;
    html.classList.toggle('is-locked', under);
  }
  function focusIn(root, prefer) {
    if (!root) return;
    const el = (prefer && root.querySelector(prefer)) || root.querySelector('input:not([type=hidden]):not([type=checkbox]), select, textarea') ||
      root.querySelector('#modal-title, #drawer-title') || root.querySelector('button, a[href]');
    if (!el) return;
    if (/^H\d$/.test(el.tagName)) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
  function renderModal() {
    const make = () => G.MODALS[M.name](M.arg);
    $('#modal-root').innerHTML = G.typo(G.MODAL_FR[M.name] && isAr() ? G.withLang('fr', make) : make());
    afterRender($('#modal-root'));
  }
  function openModal(name, arg) {
    if (DR.name === 'menu') closeDrawer(true);
    if (A.open) closeAdhan(true);
    if (!M.name) M.ret = document.activeElement;
    M.name = name; M.arg = arg;
    renderModal();
    syncInert();
    focusIn($('#modal-root .modal'), name === 'search' ? '#search-q' : (name === 'news' || name === 'install' ? '#modal-title' : null));
  }
  function closeModal(silent) {
    if (!M.name) return false;
    if (M.name === 'adhan') return closeAdhan(silent);
    const ret = M.ret;
    M.name = null; M.arg = null;
    $('#modal-root').innerHTML = '';
    syncInert();
    if (!silent && ret && document.contains(ret)) ret.focus({ preventScroll: true });
    return true;
  }
  function renderDrawer() {
    let h = '';
    if (DR.name === 'menu') h = G.menuDrawer();
    if (DR.name === 'show') {
      const body = () => G.showDetail(DR.a, DR.b);
      h = isAr() ? G.drawerShell('Émission', G.withLang('fr', body), true) : G.drawerShell(t('Émission'), body());
    }
    $('#drawer-root').innerHTML = G.typo(h);
  }
  function openDrawer(name, a, b) {
    if (!DR.name) DR.ret = document.activeElement;
    DR.name = name; DR.a = a; DR.b = b;
    renderDrawer();
    syncInert();
    focusIn($('#drawer-root .drawer'), name === 'menu' ? 'nav a' : '#drawer-title');
  }
  function closeDrawer(silent) {
    if (!DR.name) return false;
    const ret = DR.ret;
    DR.name = null;
    $('#drawer-root').innerHTML = '';
    syncInert();
    if (!silent && ret && document.contains(ret)) ret.focus({ preventScroll: true });
    return true;
  }
  function scrollChat() {
    const p = $('#fp-panel');
    if (p && (S.fpTab === 'chat' || S.fpTab === 'captions')) p.scrollTop = p.scrollHeight;
  }
  function renderFp() {
    $('#fp-root').innerHTML = S.fpOpen ? G.typo(G.fullPlayer()) : '';
    afterRender($('#fp-root'));
    scrollChat();
  }
  function openFp() {
    if (!S.fpOpen) FP.ret = document.activeElement;
    if (DR.name) closeDrawer(true);
    S.fpOpen = true; S.fpPop = null;
    renderFp();
    syncInert();
    focusIn($('#fp-root .fp'), '[data-action="fp-close"]');
  }
  function closeFp(silent) {
    if (!S.fpOpen) return false;
    S.fpOpen = false; S.fpPop = null;
    $('#fp-root').innerHTML = '';
    syncInert();
    if (!silent && FP.ret && document.contains(FP.ret)) FP.ret.focus({ preventScroll: true });
    return true;
  }
  function renderFacile() {
    set('facile-root', S.facile ? G.facile() : '');
  }
  function renderDemo() {
    set('demo-root', G.demoFab() + (S.demoOpen ? G.demoPanel() : ''));
  }
  function closeTop() {
    if (M.name) { if (M.name === 'adhan') skipAdhan(); else closeModal(); return true; }
    if (DR.name) return closeDrawer();
    if (S.fpOpen) {
      if (S.fpPop) { S.fpPop = null; refresh('fpmain'); return true; }
      return closeFp();
    }
    if (S.demoOpen) { S.demoOpen = false; renderDemo(); $('.demo-fab').focus(); return true; }
    return false;
  }

  /* ======================= Lecture ======================= */
  function syncPlayer(chChanged) {
    applyRoot();
    const fs = focusSignature();
    set('s-mini', G.mini());
    set('s-header', G.header());
    refresh('regie');
    refresh('chlive');
    refresh('antennas');
    if (S.fpOpen) {
      const fp = $('.fp');
      if (chChanged && fp) {
        fp.setAttribute('style', chStyle(chById(S.ch)));
        $('.fp-chs').innerHTML = G.fpChs();
        refresh('fpmain');
        refresh('fpside');
        scrollChat();
      } else refresh('fpcontrols');
    }
    if (S.facile) renderFacile();
    restoreFocus(fs);
  }
  function pauseEpisode() {
    if (!S.ep.playing) return;
    S.ep.playing = false;
    refresh('epplayer');
  }
  function setPlaying(on) {
    S.playing = on;
    if (on) pauseEpisode();
    syncPlayer(false);
    const c = chById(S.ch);
    announce(on ? t('Lecture') + ' : ' + chName(c) : t('Pause'));
  }
  function playCh(id, toggle) {
    if (toggle && S.ch === id && S.playing) return setPlaying(false);
    const changed = S.ch !== id;
    S.ch = id;
    if (changed) S.shift = 0;
    S.playing = true;
    pauseEpisode();
    syncPlayer(changed);
    announce(t('Lecture') + ' : ' + chName(chById(id)));
  }
  function zapTo(id) {
    if (id === S.ch) { if (!S.playing) setPlaying(true); return; }
    playCh(id, false);
  }
  function zapBy(step) {
    const i = CH.findIndex((c) => c.id === S.ch);
    zapTo(CH[(i + step + CH.length) % CH.length].id);
  }
  function syncVolume() {
    applyRoot();
    const v = S.muted ? 0 : S.volume;
    $$('[data-input="volume"]').forEach((r) => { r.value = v; r.style.setProperty('--val', v + '%'); });
    if (S.facile) renderFacile();
  }
  function setShift(v) {
    S.shift = Math.max(0, Math.min(G.MAX_SHIFT, Math.round(v)));
    if (!S.playing) S.playing = true;
    applyRoot();
    const fs = focusSignature();
    set('s-mini', G.mini());
    if (S.fpOpen) refresh('fpmain');
    restoreFocus(fs);
    announce(G.shiftStatus());
  }

  /* ======================= Adhan ======================= */
  function renderAdhan() {
    $('#modal-root').innerHTML = G.typo(G.adhanModal(A.k, { preview: A.preview }));
    if (S.ducked) $('.modal-adhan').classList.add('is-ducked');
  }
  function openAdhan(k, opts) {
    opts = opts || {};
    if (M.name && M.name !== 'adhan') closeModal(true);
    if (DR.name) closeDrawer(true);
    if (!M.name) M.ret = document.activeElement;
    M.name = 'adhan';
    A.open = true; A.k = k; A.playing = false; A.preview = !!opts.preview;
    const duck = S.playing;
    S.ducked = false;
    renderAdhan();
    syncInert();
    applyRoot();
    focusIn($('.modal-adhan'), '[data-action="adhan-listen"]');
    if (duck) {
      setTimeout(() => {
        S.ducked = true;
        const m = $('.modal-adhan');
        if (m) m.classList.add('is-ducked');
        applyRoot();
        set('s-mini', G.mini());
      }, 80);
    }
  }
  function closeAdhan(silent) {
    if (!A.open) return false;
    clearTimeout(A.timer);
    A.open = false; A.playing = false;
    S.ducked = false;
    const ret = M.ret;
    M.name = null;
    $('#modal-root').innerHTML = '';
    syncInert();
    applyRoot();
    set('s-mini', G.mini());
    if (!silent && ret && document.contains(ret)) ret.focus({ preventScroll: true });
    return true;
  }
  function skipAdhan() {
    const wasDucked = S.ducked;
    closeAdhan();
    if (wasDucked) toast(t('Le direct reprend.'), 'radio');
  }
  function onPrayerTime(k) {
    refresh('prayerband');
    refresh('pthero');
    if ((S.adhanOn && S.adhanPer[k]) || S.demoAdhan) {
      S.demoAdhan = false;
      openAdhan(k);
    } else {
      toast(t('C’est l’heure de la prière') + ' : ' + pName(k) + ' · ' + hhmm(times()[k]), 'crescent');
    }
  }

  /* ======================= Temps simulé ======================= */
  let lastSec = secOfDay(), lastMin = Math.floor(minOfDay()), lastDay = simDate().d, lastShowKey = '', tickN = 0;
  const showKey = () => CH.map((c) => liveShow(c.id).s + (nowPlaying(c.id) ? '+' : '')).join('|');
  function simTo(sec) {
    setSimTime(((sec % 86400) + 86400) % 86400 + (nowAbs() - secOfDay()));
    lastSec = secOfDay(); lastMin = Math.floor(minOfDay()); lastDay = simDate().d; lastShowKey = showKey();
    renderAll({ keepScroll: true });
  }

  /* ======================= Divers ======================= */
  function toggleReminder(el) {
    const key = el.dataset.key, on = !S.reminders[key];
    S.reminders[key] = on;
    const parts = key.split('-'), e = D.SCHEDULE[parts[0]][+parts[1]], c = chById(parts[0]);
    $$('[data-action="remind-show"][data-key="' + key + '"]').forEach((b) => {
      b.setAttribute('aria-pressed', on);
      if (!b.classList.contains('icon-btn')) {
        const fr = !!b.closest('[data-fr-only]') || !isAr();
        b.innerHTML = ic('bell') + (fr ? (on ? 'Rappel activé' : 'Me rappeler') : (on ? t('Rappel activé') : t('Me rappeler')));
      }
    });
    if (S.fpOpen) refresh('fpmain');
    toast(on ? t('Rappel activé') + ' : ' + showTitle(e) + ' · ' + e.s + ' · ' + chShort(c) : t('Rappel supprimé'), 'bell');
  }
  function castVote(key, i) {
    if (S.votes[key] != null) return;
    S.votes[key] = i;
    VOTES[key]()[i] += 1;
    refresh('poll', key);
    toast(t('Merci pour votre vote !'), 'check');
  }
  function updatePoll(key) {
    const votes = VOTES[key](), total = votes.reduce((a, b) => a + b, 0);
    votes.forEach((v, i) => {
      const pct = Math.round(v / total * 100);
      $$('[data-pct="' + key + '-' + i + '"]').forEach((el) => {
        el.textContent = pct + ' %';
        const bar = el.closest('.poll-opt').querySelector('.bar');
        if (bar) { bar.dataset.w = pct + '%'; bar.style.width = pct + '%'; }
      });
    });
    $$('[data-ptotal="' + key + '"]').forEach((el) => { el.textContent = nf(total); });
  }
  function addDedicace(d, chId) {
    S.dedicaces.forEach((x) => { x.isNew = false; });
    S.dedicaces.unshift(Object.assign({ read: false, ago: 'now', isNew: true }, d));
    refresh('wall');
    const n = L(d, 'n'), p = L(d, 'p'), to = L(d, 'to'), m = L(d, 'm');
    S.chat.unshift({ n: d.n, p: d.p, m: (d.to ? d.to + ' : ' : '') + d.m, ago: 'now', dedi: true });
    if (S.fpOpen && S.fpTab === 'chat') { refresh('fppanel'); scrollChat(); }
    const ar = d.ar || d;
    S.tickerExtra.unshift({ c: 'Dédicace', ar: 'إهداء', fr: d.n + ' (' + d.p + ')' + (d.to ? ' ' + d.to : '') + ' : « ' + d.m + ' »', a: ar.n + ' (' + ar.p + ')' + (ar.to ? ' ' + ar.to : '') + ' : « ' + ar.m + ' »' });
    if (S.tickerExtra.length > 3) S.tickerExtra.length = 3;
    S.tickIdx = 0;
    set('s-ticker', G.ticker());
    return { n, p, to, m, ch: chById(chId || S.ch) };
  }
  function downloadIcs(chId, i) {
    const e = D.SCHEDULE[chId][i], c = chById(chId);
    const day = toMin(e.s) > minOfDay() ? simDate(0) : simDate(1);
    const ymd = day.y + G.pad(day.m) + G.pad(day.d);
    const st = e.s.replace(':', '') + '00', en = e.e === '24:00' ? '235900' : e.e.replace(':', '') + '00';
    const esc = (s) => String(s).replace(/([,;\\])/g, '\\$1');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Radio Gazelle//Maquette//FR', 'BEGIN:VEVENT',
      'UID:' + chId + '-' + i + '-' + ymd + '@maquette.radio-gazelle', 'DTSTAMP:' + ymd + 'T080000Z',
      'DTSTART;TZID=Europe/Paris:' + ymd + 'T' + st, 'DTEND;TZID=Europe/Paris:' + ymd + 'T' + en,
      'SUMMARY:' + esc(e.t + ' · ' + c.name), 'DESCRIPTION:' + esc(e.d + ' — ' + e.h), 'LOCATION:' + esc('Radio Gazelle · ' + c.name),
      'BEGIN:VALARM', 'TRIGGER:-PT10M', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(e.t), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = 'radio-gazelle-' + e.t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    toast((isAr() && !document.activeElement.closest('[data-fr-only]') ? t('Ajouté à votre agenda') : 'Fichier agenda téléchargé (.ics)'), 'calendar');
  }
  function printCalendar() {
    const pr = $('#print-root');
    pr.innerHTML = G.typo(G.withLang('fr', () => G.calendarPrint()));
    document.body.classList.add('print-mode');
    const done = () => { document.body.classList.remove('print-mode'); pr.innerHTML = ''; window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    toast(t('Calendrier prêt : imprimez-le ou enregistrez-le en PDF.'), 'printer');
    setTimeout(() => window.print(), 60);
  }
  function scrollToAnchor(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const head = $('.site-header');
    const y = el.getBoundingClientRect().top + window.scrollY - (head ? head.offsetHeight : 0) - 12;
    window.scrollTo({ top: Math.max(0, y), behavior: reduced() ? 'auto' : 'smooth' });
  }
  function epSeek(id, pos) {
    const p = pod(id), total = p.dur * 60;
    if (S.ep.id !== id) S.ep = { id, pos: 0, playing: false };
    S.ep.pos = Math.max(0, Math.min(total, pos));
    refresh('epplayer'); refresh('chapters'); refresh('transcript');
  }
  const chapIdx = (p, pos) => { let c = 0; p.chap.forEach((x, i) => { const s = x[0].split(':'); if (pos >= +s[0] * 60 + +s[1]) c = i; }); return c; };
  const trIdx = (p, pos) => { let c = -1; (p.transcript || []).forEach((l, i) => { if (pos >= l[0]) c = i; }); return c; };
  function epTick() {
    const p = pod(S.ep.id), total = p.dur * 60;
    const c0 = chapIdx(p, S.ep.pos), t0 = trIdx(p, S.ep.pos);
    S.ep.pos += 1;
    if (S.ep.pos >= total) { S.ep.pos = total; S.ep.playing = false; refresh('epplayer'); return; }
    if (chapIdx(p, S.ep.pos) !== c0) { refresh('epplayer'); refresh('chapters'); }
    else {
      const f = (s) => Math.floor(s / 60) + ':' + G.pad(Math.floor(s % 60));
      $$('[data-ep-pos]').forEach((el) => { el.textContent = f(S.ep.pos); });
      $$('[data-ep-bar]').forEach((el) => { el.style.width = (S.ep.pos / total * 100).toFixed(2) + '%'; });
      $$('[data-action="ep-bar"]').forEach((el) => el.setAttribute('aria-valuenow', Math.floor(S.ep.pos)));
    }
    if (trIdx(p, S.ep.pos) !== t0) refresh('transcript');
  }
  const recTime = (s, tot) => { const f = (x) => (x >= 60 ? '1:00' : '0:' + G.pad(Math.floor(x))); return f(s) + ' / ' + (tot != null ? f(tot) : '1:00'); };
  function inCtx(el, fn) { return el.closest('[data-fr-only]') ? G.withLang('fr', fn) : fn(); }

  /* ======================= Actions (clics) ======================= */
  const ACTIONS = {
    skip: () => { const m = $('#main'); m.focus({ preventScroll: true }); m.scrollIntoView(); },
    /* Lecture */
    play: (el) => playCh(el.dataset.ch, true),
    'toggle-play': () => setPlaying(!S.playing),
    'listen-last': () => setPlaying(true),
    zap: (el) => zapTo(el.dataset.ch),
    mute: () => { S.muted = !S.muted; if (!S.muted && !S.volume) S.volume = 60; syncVolume(); announce(S.muted ? t('Son coupé') : t('Son rétabli')); },
    'open-player': () => openFp(),
    'fp-close': () => closeFp(),
    'fp-tab': (el) => { S.fpTab = el.dataset.v; refresh('fpside'); scrollChat(); const b = $('#fp-tab-' + S.fpTab); if (b) b.focus(); },
    cam: (el) => { S.cam = !S.cam; el.setAttribute('aria-pressed', S.cam); refresh('fpmain'); announce(S.cam ? t('Caméra du studio affichée') : t('Caméra du studio masquée')); },
    'fp-pop': (el) => { S.fpPop = S.fpPop === el.dataset.v ? null : el.dataset.v; refresh('fpmain'); },
    fav: () => { S.favs[S.ch] = !S.favs[S.ch]; refresh('fpmain'); toast(S.favs[S.ch] ? t('Ajoutée à vos antennes favorites') : t('Retirée de vos favoris'), 'heart'); },
    'remind-next': () => {
      const nx = nextShow(S.ch), i = D.SCHEDULE[S.ch].indexOf(nx);
      const fake = document.createElement('button');
      fake.dataset.key = S.ch + '-' + i;
      toggleReminder(fake);
    },
    sleep: (el) => {
      const v = el.dataset.v;
      if (v === 'off') { S.sleepEnd = null; toast(t('Minuteur désactivé'), 'timer'); }
      else {
        const sec = v === 'end' ? toMin(liveShow(S.ch).e) * 60 - secOfDay() : +v * 60;
        S.sleepEnd = nowAbs() + Math.max(60, sec); S.sleepMode = v;
        toast(t('La radio s’arrêtera dans') + ' ' + dur(Math.max(60, sec)), 'timer');
      }
      refresh('fpmain');
    },
    quality: (el) => { S.quality = el.dataset.v; refresh('fpmain'); toast(t('Qualité du son') + ' : ' + el.textContent, 'gauge'); },
    'copy-link': () => {
      const url = location.href.split('#')[0] + '#/chaine/' + S.ch;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).catch(() => {});
      toast(t('Lien copié'), 'share');
    },
    'ts-rel': (el) => setShift(S.shift + +el.dataset.v),
    'ts-start': () => {
      const since = secOfDay() - toMin(liveShow(S.ch).s) * 60;
      setShift(Math.min(since, G.MAX_SHIFT));
      if (since > G.MAX_SHIFT) toast(t('Le différé est limité à 2 heures.'), 'info');
    },
    'ts-live': () => { setShift(0); const b = $('.fp [data-action="toggle-play"]'); if (b) b.focus(); },
    'cap-lang': (el) => { S.capLang = el.dataset.v; refresh('fppanel'); scrollChat(); },
    /* Fenêtres et tiroirs */
    'open-dedicace': () => openModal('dedicace'),
    'open-vocal': () => openModal('vocal'),
    news: (el) => openModal('news', el.dataset.id),
    'open-event-form': () => openModal('event'),
    condoleances: (el) => openModal('condo', +el.dataset.i),
    entraide: (el) => openModal('entraide', el.dataset.k),
    'ep-share': (el) => openModal('story', el.dataset.id),
    'search-open': () => openModal('search'),
    'install-app': () => openModal('install'),
    'modal-close': () => closeModal(),
    'menu-open': () => openDrawer('menu'),
    'pg-open': (el) => { if (M.name === 'search') closeModal(true); openDrawer('show', el.dataset.ch, +el.dataset.i); },
    'drawer-close': () => closeDrawer(),
    /* Langue, saisons, affichage */
    lang: (el) => {
      const l = el.dataset.l;
      if (l === S.lang) return;
      S.lang = l;
      renderAll({ keepScroll: true });
      announce(l === 'ar' ? 'العربية' : l === 'zgh' ? 'Tamazight' : 'Français');
    },
    season: (el) => {
      S.season = el.dataset.v;
      renderAll();
      window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
      toast('Mode « ' + el.textContent + ' » activé', 'sparkles');
    },
    'facile-on': () => { if (DR.name) closeDrawer(true); S.facile = true; renderFacile(); applyRoot(); window.scrollTo(0, 0); renderDemo(); focusIn($('.facile'), 'h1'); },
    'facile-off': () => { S.facile = false; renderFacile(); applyRoot(); renderDemo(); const b = $('[data-action="facile-on"]'); if (b && b.offsetParent) b.focus(); },
    'facile-toggle': () => (S.facile ? ACTIONS['facile-off']() : ACTIONS['facile-on']()),
    'facile-ch': (el) => { const changed = el.dataset.ch !== S.ch; S.ch = el.dataset.ch; S.shift = 0; S.playing = true; pauseEpisode(); syncPlayer(changed); announce(t('Lecture') + ' : ' + chName(chById(S.ch))); },
    'facile-vol': (el) => { S.volume = Math.max(0, Math.min(100, S.volume + +el.dataset.v)); S.muted = false; syncVolume(); announce(t('Volume') + ' ' + S.volume + ' %'); },
    'theme-toggle': () => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; applyRoot(); renderDemo(); },
    'motion-toggle': () => { S.noMotion = !S.noMotion; applyRoot(); renderDemo(); if (G.FX) G.FX.wake(); },
    'demo-toggle': () => { S.demoOpen = !S.demoOpen; renderDemo(); const f = S.demoOpen ? $('.demo-panel button') : $('.demo-fab'); if (f) f.focus(); },
    /* Simulations */
    'sim-adhan': () => {
      const np = nextPrayer();
      S.demoAdhan = true;
      simTo(np.at * 60 - 4);
      toast('Heure simulée : 4 secondes avant ' + G.PR[np.k].fr + ' (' + hhmm(np.at) + ')', 'clock');
    },
    'sim-dedicace': () => {
      const p = D.DEDICACES_POOL[S.poolIdx % D.DEDICACES_POOL.length];
      S.poolIdx++;
      const r = addDedicace(p);
      toast(t('Nouvelle dédicace') + ' : ' + r.n + ' (' + r.p + ')', 'heart');
    },
    'sim-flash': () => {
      S.tickerExtra.unshift({ c: 'Flash', ar: 'عاجل', fr: 'Mistral à 90 km/h : les navettes pour le Frioul sont suspendues cet après-midi', a: 'رياح الميسترال بسرعة 90 كم/س: تعليق رحلات جزر فريول بعد الظهر' });
      if (S.tickerExtra.length > 3) S.tickerExtra.length = 3;
      S.tickIdx = 0;
      set('s-ticker', G.ticker());
      window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
      toast(t('Flash info ajouté au fil Gazelle'), 'news');
    },
    'sim-time': (el) => simTo(toMin(el.dataset.v) * 60),
    /* Prière */
    'adhan-toggle': () => {
      S.adhanOn = !S.adhanOn;
      $$('[data-action="adhan-toggle"]').forEach((b) => b.setAttribute('aria-checked', S.adhanOn));
      toast(S.adhanOn ? t('Adhan activé : à l’heure de la prière, le direct baisse en fondu.') : t('Adhan désactivé'), 'crescent');
    },
    'adhan-per': (el) => { const k = el.dataset.k; S.adhanPer[k] = !S.adhanPer[k]; refresh('perprayer'); },
    'adhan-preview': () => openAdhan(nextPrayer().k, { preview: true }),
    'adhan-listen': () => {
      if (A.playing) { closeAdhan(); toast(t('Le direct reprend.'), 'radio'); return; }
      A.playing = true;
      renderAdhan();
      focusIn($('.modal-adhan'), '[data-action="adhan-listen"]');
      clearTimeout(A.timer);
      A.timer = setTimeout(() => { if (A.open) { closeAdhan(); toast(t('Fin de l’adhan, le direct reprend.'), 'crescent'); } }, 20000);
    },
    'adhan-skip': () => skipAdhan(),
    'notif-toggle': (el) => { S.notif = !S.notif; el.setAttribute('aria-checked', S.notif); toast(S.notif ? 'Rappel 10 min avant chaque prière activé (simulation)' : 'Rappels désactivés', 'bell'); },
    adjust: (el) => { S.adjust = Math.max(-30, Math.min(30, S.adjust + +el.dataset.v)); renderAll({ keepScroll: true }); },
    'qibla-seek': () => {
      const c = $('.compass');
      if (!c) return;
      c.classList.remove('is-seeking');
      void c.getBoundingClientRect();
      c.classList.add('is-seeking');
      setTimeout(() => toast('Sur téléphone, la boussole guide vers ' + G.QIBLA + '° (simulation)', 'compass'), 1500);
    },
    'print-cal': () => printCalendar(),
    ics: (el) => downloadIcs(el.dataset.ch, +el.dataset.i),
    'remind-show': (el) => toggleReminder(el),
    /* Participation */
    vote: (el) => castVote(el.dataset.key, +el.dataset.i),
    'q-vote': (el) => {
      const id = el.dataset.id, q = S.questions.find((x) => String(x.id) === id), k = 'q' + id, on = !S.votes[k];
      if (!q) return;
      S.votes[k] = on; q.v += on ? 1 : -1;
      refresh('questions');
    },
    'top-vote': (el) => voteCount(el, 'top', S.top),
    'talent-vote': (el) => voteCount(el, 'tal', S.talents),
    mem: (el) => { S.mem = +el.dataset.i; refresh('memoire'); },
    pronounce: (el) => toast('« ' + el.dataset.w + ' » : prononciation enregistrée par la radio (simulation)', 'volume'),
    acc: (el) => {
      const open = el.getAttribute('aria-expanded') !== 'true';
      el.setAttribute('aria-expanded', open);
      const p = document.getElementById(el.getAttribute('aria-controls'));
      if (p) p.hidden = !open;
    },
    'upload-son': () => toast('Fichier reçu (simulation) : l’équipe de Gazelle Musique écoute ton son !', 'upload'),
    'wall-pause': () => {
      S.wallPaused = !S.wallPaused;
      $$('.wall').forEach((w) => w.classList.toggle('is-paused', S.wallPaused));
      $$('[data-action="wall-pause"]').forEach((b) => {
        b.setAttribute('aria-pressed', S.wallPaused);
        b.innerHTML = ic(S.wallPaused ? 'play' : 'pause');
        b.setAttribute('aria-label', inCtx(b, () => (S.wallPaused ? t('Relancer le défilement') : t('Mettre le défilement en pause'))));
      });
    },
    'ticker-next': () => tickerStep(),
    'ticker-pause': (el) => {
      S.tickerPaused = !S.tickerPaused;
      const tk = $('.ticker');
      if (tk) tk.classList.toggle('is-paused', S.tickerPaused);
      el.setAttribute('aria-pressed', S.tickerPaused);
      el.innerHTML = ic(S.tickerPaused ? 'play' : 'pause');
      el.setAttribute('aria-label', S.tickerPaused ? t('Relancer le fil') : t('Mettre le fil en pause'));
    },
    'home-pod': (el) => { S.homePodCh = el.dataset.ch; refresh('homepod'); },
    carousel: (el) => {
      const sec = el.closest('section'), car = sec && sec.querySelector('[data-carousel]');
      if (!car) return;
      const rtl = getComputedStyle(car).direction === 'rtl';
      car.scrollBy({ left: +el.dataset.dir * car.clientWidth * 0.8 * (rtl ? -1 : 1), behavior: reduced() ? 'auto' : 'smooth' });
    },
    'agenda-arr': (el) => { S.agendaArr = el.dataset.arr; refresh('agenda'); },
    'asso-dom': (el) => { S.assoDom = el.dataset.v; refresh('assos'); },
    khatma: (el) => {
      const n = +el.dataset.n;
      S.khatmaMine = S.khatmaMine === n ? null : n;
      refresh('khatma');
      toast(S.khatmaMine ? t('Hizb') + ' ' + n + ' : ' + t('réservé pour vous. Merci pour votre participation !') : t('Réservation annulée'), 'book');
    },
    'aid-formula': (el) => {
      S.aid.formula = +el.dataset.i;
      $$('[data-action="aid-formula"]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.i === el.dataset.i));
      refresh('aidcard');
    },
    'don-freq': (el) => { S.don.freq = el.dataset.v; refresh('donhome'); refresh('don'); },
    'don-amount': (el) => { S.don.amount = el.dataset.v === 'other' ? 'other' : +el.dataset.v; refresh('donhome'); refresh('don'); },
    'don-submit': (el) => {
      const v = S.don.amount === 'other' ? (S.don.other || 30) : S.don.amount, fr = !!el.closest('[data-fr-only]') || !isAr();
      toast(fr ? 'Merci pour votre don de ' + v + ' €' + (S.don.freq === 'month' ? ' par mois' : '') + ' ! (paiement simulé)' : t('شكرًا على تبرعكم!') + ' ' + v + ' €', 'heart');
    },
    'chip-toggle': (el) => el.setAttribute('aria-pressed', el.getAttribute('aria-pressed') !== 'true'),
    arr: (el) => { S.arr = +el.dataset.n; refresh('arrmap'); refresh('arrpanel'); },
    'com-type': (el) => { S.comType = el.dataset.v; refresh('comagenda'); },
    'com-free': () => { S.comFree = !S.comFree; refresh('comagenda'); },
    'pg-day': (el) => {
      S.pg.day = +el.dataset.i;
      $$('[data-action="pg-day"]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.i === el.dataset.i));
      refresh('pg'); refresh('pgm');
    },
    'pg-type': (el) => {
      S.pg.type = el.dataset.v;
      $$('[data-action="pg-type"]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === el.dataset.v));
      refresh('pg');
    },
    'pg-mch': (el) => { S.pg.mch = el.dataset.ch; refresh('pgm'); },
    'pod-ch': (el) => {
      S.pod.ch = el.dataset.v;
      $$('[data-action="pod-ch"]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === el.dataset.v));
      refresh('podgrid');
    },
    'ep-play-card': (el) => {
      const id = el.dataset.id;
      S.ep = { id, pos: S.ep.id === id ? S.ep.pos : 0, playing: true };
      if (S.playing) { S.playing = false; syncPlayer(false); }
      if (location.hash !== '#/podcasts/' + id) location.hash = '#/podcasts/' + id;
      else { refresh('epplayer'); refresh('chapters'); refresh('transcript'); }
    },
    'ep-toggle': (el) => {
      const id = el.dataset.id;
      if (S.ep.id !== id) S.ep = { id, pos: 0, playing: true };
      else S.ep.playing = !S.ep.playing;
      if (S.ep.playing && S.playing) { S.playing = false; syncPlayer(false); }
      refresh('epplayer');
    },
    'ep-seek': (el) => { epSeek(el.dataset.id, +el.dataset.t); if (!S.ep.playing) ACTIONS['ep-toggle']({ dataset: { id: el.dataset.id } }); },
    'ep-seek-rel': (el) => { const id = S.ep.id || (location.hash.split('/')[2]) || 'p4'; epSeek(id, (S.ep.id === id ? S.ep.pos : 0) + +el.dataset.v); },
    'ep-bar': (el, ev) => {
      const r = el.getBoundingClientRect(), id = el.dataset.id, p = pod(id);
      epSeek(id, Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * p.dur * 60);
    },
    'ep-download': () => toast('Épisode disponible hors connexion (simulation)', 'download'),
    quiz: (el) => {
      S.quiz = +el.dataset.i;
      refresh('quiz');
      toast(S.quiz === 1 ? 'Bravo, bonne réponse !' : 'Raté ! C’est Dahmane El Harrachi.', S.quiz === 1 ? 'trophy' : 'info');
    },
    'whatsapp-studio': (el) => {
      const c = chById(el.dataset.ch), fr = !!el.closest('[data-fr-only]') || !isAr();
      toast(fr ? 'WhatsApp du studio ' + c.studio + ' : lien simulé dans la maquette' : t('WhatsApp du studio') + ' ' + c.studio + ' · ' + t('Lien simulé dans la maquette'), 'whatsapp');
    },
    toast: (el) => toast(el.dataset.msg, el.dataset.icon),
    noop: (el) => { if (el.getAttribute('role') === 'switch') el.setAttribute('aria-checked', el.getAttribute('aria-checked') !== 'true'); },
    /* Studio vocal */
    'rec-start': () => { S.rec = { state: 'rec', t: 0, consent: false, play: false, pt: 0 }; refresh('vocal'); announce(t('Enregistrement en cours')); },
    'rec-stop': () => { if (!S.rec) return; S.rec.state = 'done'; S.rec.t = Math.max(1, S.rec.t); refresh('vocal'); announce(t('Enregistrement terminé')); },
    'rec-play': () => { S.rec.play = !S.rec.play; S.rec.pt = 0; refresh('vocal'); },
    'rec-reset': () => { S.rec = null; refresh('vocal'); },
    'rec-send': () => { S.rec.state = 'sent'; S.rec.play = false; refresh('vocal'); toast(t('Message vocal envoyé au studio'), 'mic'); }
  };
  function voteCount(el, prefix, arr) {
    const i = +el.dataset.i, k = prefix + i, on = !S.votes[k];
    S.votes[k] = on;
    arr[i] += on ? 1 : -1;
    el.setAttribute('aria-pressed', on);
    const sp = el.querySelector('span');
    if (sp) sp.textContent = nf(arr[i]);
  }

  /* ======================= Formulaires ======================= */
  const FORMS = {
    dedicace: (f) => {
      const fd = new FormData(f), g = (k) => String(fd.get(k) || '').trim();
      const r = addDedicace({ n: g('n'), p: g('p'), to: g('to'), m: g('m') }, g('c'));
      const inModal = !!f.closest('.modal');
      if (inModal) closeModal(); else f.reset();
      toast(t('Merci') + ' ' + r.n + ' ! ' + t('Votre dédicace est sur le mur. Elle passera bientôt sur') + ' ' + chShort(r.ch) + '.', 'heart');
    },
    chat: (f) => {
      const inp = f.querySelector('input'), v = inp.value.trim(), c = chById(S.ch);
      if (!v) return;
      S.chat.unshift({ n: t('Vous'), p: t('Marseille'), m: v, ago: 'now', mine: true });
      inp.value = '';
      refresh('fppanel');
      scrollChat();
      setTimeout(() => {
        S.chat.unshift({ n: t('Studio') + ' ' + c.studio, p: chShort(c), m: t('Merci pour votre message ! On le lit à l’antenne dans quelques minutes.'), ago: 'now' });
        if (S.fpOpen && S.fpTab === 'chat') { refresh('fppanel'); scrollChat(); }
      }, 2600);
    },
    ask: (f) => {
      const inp = f.querySelector('input'), v = inp.value.trim();
      if (!v) return;
      const id = 'u' + Date.now();
      S.questions.push({ id, n: 'Vous', p: 'Marseille', t: v, v: 1, mine: true });
      S.votes['q' + id] = true;
      f.reset();
      refresh('questions');
      toast('Question envoyée à la régie : faites-la soutenir pour qu’elle remonte !', 'send');
    },
    newsletter: (f) => { f.reset(); toast(t('Merci ! Vous recevrez le programme chaque lundi (simulation).'), 'mail'); },
    contact: (f) => { f.reset(); toast('Message envoyé : l’équipe vous répond sous 48 h (simulation).', 'mail'); },
    event: () => { closeModal(); toast(t('Merci ! Votre événement sera publié après validation.'), 'calendar'); },
    condo: () => { closeModal(); toast('Vos condoléances ont été transmises à la famille.', 'heart'); },
    entraide: () => { closeModal(); toast('Merci ! Votre annonce sera publiée après vérification par la radio.', 'handHeart'); }
  };

  /* ======================= Champs ======================= */
  const INPUTS = {
    volume: (el) => { S.volume = +el.value; S.muted = S.volume === 0; el.style.setProperty('--val', el.value + '%'); applyRoot(); },
    'aid-name': (el) => { S.aid.name = el.value; refresh('aidcard'); },
    'com-arr': (el) => { S.comArr = el.value; refresh('comagenda'); },
    'don-other': (el) => { S.don.other = Math.max(1, Math.round(+el.value) || 1); $$('[data-don-recap]').forEach((r) => { r.innerHTML = G.donRecap(); }); },
    method: (el) => { S.method = el.value; renderAll({ keepScroll: true }); toast('Méthode de calcul : ' + G.P.METHODS[S.method].label, 'sliders'); },
    voice: (el) => { S.adhanVoice = +el.value; toast('Voix ' + el.value + ' choisie pour l’adhan', 'volume'); },
    'rec-consent': (el) => { if (S.rec) { S.rec.consent = el.checked; refresh('vocal'); } },
    'pod-q': (el) => { S.pod.q = el.value; refresh('podgrid'); },
    'pod-theme': (el) => { S.pod.theme = el.value; refresh('podgrid'); },
    'pod-lang': (el) => { S.pod.lang = el.value; refresh('podgrid'); },
    'pod-dur': (el) => { S.pod.dur = el.value; refresh('podgrid'); },
    timeshift: (el, ev) => {
      const v = G.MAX_SHIFT - +el.value;
      if (ev.type === 'input') {
        S.shift = v;
        el.style.setProperty('--val', (+el.value / G.MAX_SHIFT * 100).toFixed(1) + '%');
        const st = $('[data-ts-status]');
        if (st) st.textContent = G.shiftStatus();
        el.setAttribute('aria-valuetext', G.shiftStatus());
      } else setShift(v);
    },
    'sim-time': (el) => { if (el.value) simTo(toMin(el.value) * 60); },
    search: (el) => { const r = $('[data-search-results]'); if (r) r.innerHTML = G.typo(G.searchResults(el.value)); }
  };

  /* ======================= Événements ======================= */
  let swipe = null, swallowClick = false;
  function onClick(e) {
    if (swallowClick) { swallowClick = false; e.preventDefault(); e.stopPropagation(); return; }
    const bd = e.target.closest('[data-backdrop]');
    if (bd && e.target === bd) { if (bd.dataset.backdrop === 'adhan') skipAdhan(); else closeModal(); return; }
    const el = e.target.closest('[data-action]');
    if (el) {
      if (el.tagName === 'A') e.preventDefault();
      if (el.disabled || el.getAttribute('aria-disabled') === 'true') return;
      const fn = ACTIONS[el.dataset.action];
      if (fn) fn(el, e);
      return;
    }
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (href === '#main') { e.preventDefault(); ACTIONS.skip(); return; }
    if (href === '#') { e.preventDefault(); return; }
    if (href.indexOf('#/') === 0) {
      const anchor = a.dataset.anchor || null;
      const same = href === location.hash || (href === '#/' && (location.hash === '' || location.hash === '#'));
      if (same) {
        e.preventDefault();
        closeModal(true); closeDrawer(true); closeFp(true);
        if (anchor) scrollToAnchor(anchor);
        else window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
      } else pendingAnchor = anchor;
    }
  }
  function onInput(ev) {
    const el = ev.target.closest('[data-input]');
    if (!el) return;
    const k = el.dataset.input, type = el.type;
    const changeOnly = el.tagName === 'SELECT' || type === 'checkbox' || type === 'radio' || type === 'time';
    if (ev.type === 'input' && changeOnly) return;
    if (ev.type === 'change' && !changeOnly && k !== 'timeshift') return;
    const fn = INPUTS[k];
    if (fn) fn(el, ev);
  }
  function onSubmit(ev) {
    const f = ev.target.closest('form[data-form]');
    if (!f) return;
    ev.preventDefault();
    const fn = FORMS[f.dataset.form];
    if (fn) fn(f); else toast('Envoyé (simulation)', 'send');
  }
  function onKey(ev) {
    const tg = ev.target, tag = tg.tagName || '';
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(tag) || tg.isContentEditable;
    if (ev.key === 'Escape') { if (closeTop()) ev.preventDefault(); return; }
    if (ev.key === 'Tab') { trapFocus(ev); return; }
    if (tg.getAttribute && tg.getAttribute('role') === 'tab' && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight')) {
      const tabs = $$('[role="tab"]', tg.closest('[role="tablist"]'));
      const rtl = getComputedStyle(tg).direction === 'rtl';
      const step = (ev.key === 'ArrowRight' ? 1 : -1) * (rtl ? -1 : 1);
      const nx = tabs[(tabs.indexOf(tg) + step + tabs.length) % tabs.length];
      ev.preventDefault();
      nx.click();
      return;
    }
    if (tg.dataset && tg.dataset.action === 'ep-bar' && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight')) {
      ev.preventDefault();
      epSeek(tg.dataset.id, (S.ep.id === tg.dataset.id ? S.ep.pos : 0) + (ev.key === 'ArrowRight' ? 15 : -15));
      const b = $('[data-action="ep-bar"]');
      if (b) b.focus();
      return;
    }
    if (typing || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (M.name || DR.name) return;
    if (/^[1-4]$/.test(ev.key)) { ev.preventDefault(); zapTo(CH[+ev.key - 1].id); return; }
    if (ev.key === ' ' || ev.code === 'Space') {
      if (/^(BUTTON|A|SUMMARY)$/.test(tag) || (tg.getAttribute && tg.getAttribute('role'))) return;
      ev.preventDefault();
      setPlaying(!S.playing);
      return;
    }
    if (S.fpOpen && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') && !tg.closest('.fp-side')) {
      ev.preventDefault();
      zapBy((ev.key === 'ArrowRight' ? 1 : -1) * (isAr() ? -1 : 1));
    }
  }
  function trapFocus(ev) {
    const layer = topLayer();
    if (!layer) return;
    const f = $$('a[href], button:not([disabled]), input:not([disabled]):not([type=hidden]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', layer)
      .filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (!layer.contains(document.activeElement)) { ev.preventDefault(); first.focus(); return; }
    if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
    else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
  }
  function onPointerDown(e) {
    const z = e.target.closest('[data-swipe="zap"]');
    if (!z || e.target.closest('input')) { swipe = null; return; }
    swipe = { x: e.clientX, y: e.clientY, t: Date.now() };
  }
  function onPointerUp(e) {
    if (!swipe) return;
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y, dt = Date.now() - swipe.t;
    swipe = null;
    if (Math.abs(dx) > 60 && Math.abs(dy) < 50 && dt < 900) {
      swallowClick = true;
      setTimeout(() => { swallowClick = false; }, 60);
      zapBy((dx < 0 ? 1 : -1) * (isAr() ? -1 : 1));
    }
  }

  /* ======================= Navigation ======================= */
  let pendingAnchor = null, firstRoute = true;
  function onRoute() {
    closeModal(true); closeDrawer(true); closeFp(true);
    const { r, a } = parseHash();
    if (S.ep.playing && !(r === 'podcasts' && a === S.ep.id)) S.ep.playing = false;
    const first = firstRoute;
    firstRoute = false;
    const swap = () => {
      set('s-header', G.header());
      set('s-tabbar', G.tabbar());
      renderMain();
      if (pendingAnchor) {
        const id = pendingAnchor;
        pendingAnchor = null;
        requestAnimationFrame(() => scrollToAnchor(id));
      } else window.scrollTo(0, 0);
      if (!first) {
        const h = $('#main h1');
        if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
        announce(pageTitle());
      }
    };
    if (!first && document.startViewTransition && !reduced() && !document.hidden) {
      if (pageVT) pageVT.skipTransition();
      const vt = pageVT = document.startViewTransition(swap);
      vt.ready.catch(() => {});
      vt.finished.catch(() => {}).then(() => { if (pageVT === vt) pageVT = null; });
    } else swap();
  }

  /* Le fil Gazelle : message suivant, avec une bascule 3D (sans animation si l'on réduit les animations) */
  function tickerStep() {
    const stage = $('[data-ticker-stage]');
    if (!stage) return;
    const list = G.tickerList();
    S.tickIdx = ((S.tickIdx || 0) + 1) % list.length;
    const quiet = reduced();
    stage.querySelectorAll('.ticker-msg.is-out').forEach((x) => x.remove());
    const old = stage.querySelector('.ticker-msg');
    const tpl = document.createElement('template');
    tpl.innerHTML = G.typo(G.tickerMsg(list[S.tickIdx], quiet ? '' : 'is-enter'));
    const nu = tpl.content.firstElementChild;
    stage.appendChild(nu);
    if (quiet) { if (old) old.remove(); return; }
    void nu.offsetWidth;
    nu.classList.remove('is-enter');
    if (old) { old.classList.add('is-out'); setTimeout(() => old.remove(), 750); }
  }

  /* ======================= Horloge (chaque seconde) ======================= */
  function tick() {
    tickN++;
    const s = secOfDay(), m = minOfDay(), hm = hhmm(m);
    if (tickN % 6 === 0 && !S.tickerPaused && !document.hidden) {
      const tk = $('.ticker');
      if (tk && !tk.matches(':hover, :focus-within')) tickerStep();
    }
    $$('[data-clock]').forEach((el) => { el.textContent = clock(s); });
    $$('[data-clock-hm]').forEach((el) => { if (el.textContent !== hm) el.textContent = hm; });
    const np = nextPrayer();
    $$('[data-np-in]').forEach((el) => {
      const v = inCtx(el, () => (el.classList.contains('pp-in') ? '· ' : '') + t('dans') + ' ' + dur(np.in));
      if (el.textContent !== v) el.textContent = v;
    });
    $$('[data-np-name]').forEach((el) => { const v = inCtx(el, () => pName(np.k) + ' ' + hhmm(np.at)); if (el.textContent !== v) el.textContent = v; });
    $$('[data-np-cd]').forEach((el) => { el.textContent = hms(np.in); });
    $$('[data-np-label]').forEach((el) => {
      const v = 'avant <b>' + G.PR[np.k].fr + '</b> (' + hhmm(np.at) + ')' + (np.tomorrow ? ' demain' : '');
      if (el.innerHTML !== v) el.innerHTML = v;
    });
    /* Barres de progression : « transform » (carte graphique), jamais « width », pour ne pas recalculer la page chaque seconde */
    $$('[data-progress]').forEach((el) => { el.style.transform = 'scaleX(' + (progress(liveShow(el.dataset.progress), m) / 100).toFixed(4) + ')'; });
    $$('[data-wave]').forEach((el) => {
      const id = el.dataset.wave, on = Math.round(progress(heardShow(id), m - (id === S.ch ? S.shift / 60 : 0)) / 100 * el.children.length);
      Array.prototype.forEach.call(el.children, (b, i) => { if (b.classList.contains('on') !== i < on) b.classList.toggle('on', i < on); });
    });
    $$('[data-now-line]').forEach((el) => { el.style.left = ((m - 360) / 60 * (+el.dataset.scale || 150)) + 'px'; el.dataset.label = hm; });
    if (tickN % 3 === 0) {
      CH.forEach((c) => { S.listeners[c.id] = Math.max(80, S.listeners[c.id] + Math.round((Math.random() - 0.42) * 9)); });
      $$('[data-listeners]').forEach((el) => { el.textContent = nf(S.listeners[el.dataset.listeners]); });
      $$('[data-total]').forEach((el) => { el.textContent = nf(G.totalListeners()); });
    }
    if (S.season === 'ramadan') refresh('ramcounters');
    if (S.sleepEnd) {
      $$('[data-sleep-left]').forEach((el) => { el.textContent = G.sleepLabel(); });
      if (nowAbs() >= S.sleepEnd) {
        S.sleepEnd = null;
        if (S.playing) setPlaying(false);
        if (S.fpOpen) refresh('fpmain');
        toast(t('Minuteur : la radio est en pause. Bonne nuit !'), 'moon');
      }
    }
    if (S.rec && S.rec.state === 'rec') {
      S.rec.t += 1;
      if (S.rec.t >= 60) { S.rec.state = 'done'; refresh('vocal'); }
      else $$('[data-rec-time]').forEach((el) => { el.textContent = recTime(S.rec.t); });
    }
    if (S.rec && S.rec.play) {
      S.rec.pt += 1;
      if (S.rec.pt >= S.rec.t) { S.rec.play = false; refresh('vocal'); }
      else $$('[data-rec-time]').forEach((el) => { el.textContent = recTime(S.rec.pt, S.rec.t); });
    }
    if (S.ep.playing) epTick();
    if (tickN % 8 === 0) {
      S.capIdx++;
      if (S.fpOpen && S.fpTab === 'captions') { refresh('fppanel'); scrollChat(); }
    }
    if (S.season === 'match' && tickN % 20 === 0 && S.matchMin < 90) S.matchMin++;
    $$('[data-match-min]').forEach((el) => { el.textContent = S.matchMin + '’'; });
    if (tickN % 5 === 0 && $('[data-block="poll"][data-arg="debate"]')) {
      S.debate[Math.floor(Math.random() * S.debate.length)] += 1 + Math.floor(Math.random() * 3);
      updatePoll('debate');
    }
    /* Passage d'une heure de prière, d'un rappel, de l'iftar */
    const prev = lastSec;
    lastSec = s;
    if (s > prev && s - prev < 6) {
      const T = times();
      SALAT.forEach((k) => {
        const at = T[k] * 60;
        if (prev < at && s >= at) onPrayerTime(k);
        if (S.notif && prev < at - 600 && s >= at - 600) toast(t('Dans 10 minutes') + ' : ' + pName(k) + ' · ' + hhmm(T[k]), 'bell');
      });
      if (S.season === 'ramadan' && prev < T.maghrib * 60 && s >= T.maghrib * 60) toast(t('C’est l’heure de l’iftar ! Saha ftourkoum'), 'utensils');
      Object.keys(S.reminders).forEach((key) => {
        if (!S.reminders[key]) return;
        const p = key.split('-'), e = D.SCHEDULE[p[0]][+p[1]], st = toMin(e.s) * 60;
        if (prev < st && s >= st) toast(t('C’est parti') + ' : ' + showTitle(e) + ' · ' + chShort(chById(p[0])), 'bell');
      });
    }
    const mi = Math.floor(m);
    if (mi !== lastMin) { lastMin = mi; onMinute(); }
  }
  function onMinute() {
    const d = simDate().d;
    if (d !== lastDay) { lastDay = d; lastShowKey = showKey(); renderAll({ keepScroll: true }); return; }
    refresh('prayerband');
    refresh('pthero');
    const k = showKey();
    if (k !== lastShowKey) {
      lastShowKey = k;
      const fs = focusSignature();
      refresh('regie'); refresh('chlive'); refresh('antennas'); refresh('frise'); refresh('pg'); refresh('pgm');
      set('s-mini', G.mini());
      if (S.fpOpen) { refresh('fpmain'); refresh('fppanel'); }
      if (S.facile) renderFacile();
      restoreFocus(fs);
    }
  }

  /* ======================= Démarrage ======================= */
  function readParams() {
    const q = new URLSearchParams(location.search);
    if (['fr', 'ar', 'zgh'].indexOf(q.get('lang')) >= 0) S.lang = q.get('lang');
    if (['normal', 'ramadan', 'aid', 'yennayer', 'match', 'traversee'].indexOf(q.get('season')) >= 0) S.season = q.get('season');
    if (q.get('theme') === 'dark' || q.get('theme') === 'light') S.theme = q.get('theme');
    if (q.get('facile') === '1') S.facile = true;
    if (q.get('demo') === '1') S.demoOpen = true;
    if (q.get('play') === '1') S.playing = true;
    if (q.get('ch') && CH.some((c) => c.id === q.get('ch'))) S.ch = q.get('ch');
    if (/^\d\d:\d\d$/.test(q.get('time') || '')) setSimTime(toMin(q.get('time')) * 60);
  }
  function init() {
    readParams();
    lastSec = secOfDay(); lastMin = Math.floor(minOfDay()); lastDay = simDate().d; lastShowKey = showKey();
    renderAll();
    onRoute();
    initZone();
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('change', onInput);
    document.addEventListener('submit', onSubmit);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('pointerup', onPointerUp);
    window.addEventListener('hashchange', onRoute);
    setInterval(tick, 1000);
    html.classList.add('is-ready');
  }

  G.app = { renderAll, refresh, openModal, closeModal, openDrawer, openFp, closeFp, openAdhan, simTo, ACTIONS };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window.GZ);

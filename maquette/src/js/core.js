/* Cœur de la maquette : état, horloge simulée, prière, antennes, utilitaires. */
(function (root) {
  'use strict';
  const D = root.GZData, I = root.GZI18n, P = root.GZPrayer;
  const t = I.t, L = I.L;

  /* ---------- Utilitaires ---------- */
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]);
  /* Typographie française : espace insécable avant ! ? ; : » et après « (texte uniquement, jamais les attributs). */
  const typo = (html) => String(html).replace(/>([^<]+)</g, (m, txt) => '>' + txt.replace(/ ([!?;:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') + '<');
  const $ = (sel, el) => (el || document).querySelector(sel);
  const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));
  const pad = (n) => (n < 10 ? '0' : '') + n;
  const nf = (n) => Math.round(n).toLocaleString('fr-FR');
  const isAr = () => I.getLang() === 'ar';
  const isZgh = () => I.getLang() === 'zgh';
  const toMin = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const hhmm = (min) => P.hhmm(min);
  const hms = (sec) => { sec = Math.max(0, Math.floor(sec)); return pad(Math.floor(sec / 3600)) + ':' + pad(Math.floor(sec % 3600 / 60)) + ':' + pad(sec % 60); };
  const clock = (sec) => { sec = Math.floor(sec) % 86400; return pad(Math.floor(sec / 3600)) + ':' + pad(Math.floor(sec % 3600 / 60)) + ':' + pad(sec % 60); };
  /* Durée lisible : « 1 h 12 », « 12 min » (arabe : « 1 س 12 د ») */
  function dur(sec) {
    const m = Math.ceil(Math.max(0, sec) / 60);
    const h = Math.floor(m / 60), r = m % 60;
    if (isAr()) return h ? (h + ' س' + (r ? ' ' + r + ' د' : '')) : (r + ' د');
    if (m < 1) return '< 1 min';
    return h ? (h + ' h' + (r ? ' ' + pad(r) : '')) : (r + ' min');
  }
  function initials(name) {
    if (!name) return '';
    const parts = name.split('&').map((p) => p.trim().replace(/^(Dr|Maître|Hadj|DJ)\s+/, ''));
    if (parts.length > 1 && parts.every((p) => !/\s/.test(p))) return parts.map((p) => p[0]).join('·');
    const w = parts[0].split(/\s+/).filter(Boolean);
    return (w[0][0] + (w[1] ? w[1][0] : '')).toUpperCase();
  }
  const arrLabel = (a) => (isAr() ? 'الدائرة ' + parseInt(a, 10) : a);

  /* ---------- État ---------- */
  const prefersDark = root.matchMedia && root.matchMedia('(prefers-color-scheme: dark)').matches;
  const S = {
    lang: 'fr', season: 'normal', theme: prefersDark ? 'dark' : 'light', facile: false,
    playing: false, ch: '98fm', volume: 80, muted: false, shift: 0, ducked: false,
    tickerPaused: false, wallPaused: false,
    adhanOn: false, adhanPer: { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true }, adhanVoice: 1, notif: false,
    method: 'uoif', adjust: 0,
    quality: 'auto', sleepEnd: null, favs: {}, reminders: {},
    fpOpen: false, fpTab: 'chat', capLang: 'fr', cam: false, fpPop: null, capIdx: 2,
    votes: {}, dedicaces: D.DEDICACES.map((d) => Object.assign({}, d)), poolIdx: 0, homePoll: D.POLL_HOME.o.map((o) => o.v),
    rec: null, quiz: null, tickerExtra: [], modal: null, matchMin: 67,
    chat: D.CHAT.map((c) => Object.assign({}, c)),
    debate: D.DEBATE.o.map((o) => o.v), questions: D.DEBATE.questions.map((q) => Object.assign({}, q)),
    nextTopics: D.DEBATE.next.map((o) => o.v), top: D.TOP.map((x) => x.v), talents: D.TALENTS.map((x) => x.v),
    khatma: {}, khatmaMine: null,
    don: { freq: 'once', amount: 20 },
    homePodCh: 'all', agendaArr: 'all',
    pod: { ch: 'all', q: '', theme: 'all', lang: 'all', dur: 'all' },
    pg: { day: 0, type: 'all', mch: '98fm' },
    arr: 3, mem: 2, assoDom: 'all', comArr: 'all', comType: 'all', comFree: false,
    ep: { id: null, pos: 0, playing: false },
    listeners: Object.assign({}, D.LISTENERS),
    aid: { name: 'Samia', formula: 0 },
    demoOpen: false
  };
  /* Khatma : 41 ahzab déjà réservés sur 60 */
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 24, 25, 26, 28, 29, 30, 31, 33, 34, 36, 37, 40, 41, 43, 45, 47, 50, 52, 55, 58].forEach((n) => { S.khatma[n] = true; });

  /* ---------- Horloge simulée (secondes depuis minuit, heure de Marseille) ---------- */
  const SIM = { base: D.SIM.h * 3600 + D.SIM.min * 60, t0: Date.now() };
  const nowAbs = () => SIM.base + (Date.now() - SIM.t0) / 1000;
  const secOfDay = () => ((nowAbs() % 86400) + 86400) % 86400;
  const minOfDay = () => secOfDay() / 60;
  const dayOffset = () => Math.floor(nowAbs() / 86400);
  function setSimTime(sec) { SIM.base = sec; SIM.t0 = Date.now(); }
  function simDate(off) {
    const d = new Date(Date.UTC(D.SIM.y, D.SIM.m - 1, D.SIM.d + dayOffset() + (off || 0)));
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), wd: d.getUTCDay(), date: d };
  }
  const WD = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const WD_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const MO = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const MO_S = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  const MO_AR = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const MO_ABBR = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  /* « 10 déc. » → « 10 ديسمبر » en arabe */
  const dateTag = (s) => { const m = String(s).match(/^(\d+)\s+(\S+)$/), i = m ? MO_ABBR.indexOf(m[2]) : -1; return isAr() && i >= 0 ? m[1] + ' ' + MO_AR[i] : s; };
  function dateLong(off) {
    const d = simDate(off);
    if (isAr()) return WD_AR[d.wd] + ' ' + d.d + ' ' + MO_AR[d.m - 1] + ' ' + d.y;
    const w = WD[d.wd];
    return w[0].toUpperCase() + w.slice(1) + ' ' + d.d + ' ' + MO[d.m - 1] + ' ' + d.y;
  }
  function dateShort(off) {
    const d = simDate(off);
    if (isAr()) return WD_AR[d.wd] + ' ' + d.d + ' ' + MO_AR[d.m - 1];
    return WD[d.wd].slice(0, 3) + '. ' + d.d + ' ' + MO_S[d.m - 1];
  }
  function hijri(off) { const d = simDate(off); return P.hijri(d.y, d.m, d.d, isAr() ? 'ar' : 'fr'); }

  /* ---------- Prière ---------- */
  const PRAYERS = [
    { k: 'fajr', fr: 'Fajr', ar: 'الفجر', al: 'd’Al-Fajr' },
    { k: 'sunrise', fr: 'Chourouk', ar: 'الشروق', al: '' },
    { k: 'dhuhr', fr: 'Dhohr', ar: 'الظهر', al: 'd’Al-Dhohr' },
    { k: 'asr', fr: 'Asr', ar: 'العصر', al: 'd’Al-Asr' },
    { k: 'maghrib', fr: 'Maghrib', ar: 'المغرب', al: 'd’Al-Maghrib' },
    { k: 'isha', fr: 'Icha', ar: 'العشاء', al: 'd’Al-Icha' }
  ];
  const PR = {}; PRAYERS.forEach((p) => { PR[p.k] = p; });
  const SALAT = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const pName = (k) => (isAr() ? PR[k].ar : PR[k].fr);
  const tcache = {};
  function times(off, y, m, d) {
    let dt = { y, m, d };
    if (y == null) dt = simDate(off || 0);
    const key = dt.y + '-' + dt.m + '-' + dt.d + '|' + S.method + '|' + S.adjust;
    if (!tcache[key]) tcache[key] = P.compute(dt.y, dt.m, dt.d, { method: S.method, adjust: S.adjust });
    return tcache[key];
  }
  function nextPrayer() {
    const s = secOfDay(), T = times();
    for (const k of SALAT) { if (T[k] * 60 > s) return { k, at: T[k], in: T[k] * 60 - s, tomorrow: false }; }
    const T2 = times(1);
    return { k: 'fajr', at: T2.fajr, in: 86400 - s + T2.fajr * 60, tomorrow: true };
  }
  /* Prière « en cours » pendant 15 min après l'adhan */
  function currentPrayer() {
    const s = secOfDay(), T = times();
    for (const k of SALAT) { if (s >= T[k] * 60 && s < T[k] * 60 + 900) return k; }
    return null;
  }
  const QIBLA = 116;

  /* ---------- Antennes et programmes ---------- */
  const CH = D.CHANNELS;
  const chById = (id) => CH.find((c) => c.id === id) || CH[0];
  const chStyle = (c) => '--c:' + c.color + ';--c-ink:' + c.ink + ';--c-light:' + c.light + ';--c-deep:' + c.text;
  const chName = (c) => L(c, 'name');
  const chShort = (c) => L(c, 'short');
  const chTheme = (c) => L(c, 'theme');
  const NIGHT = { s: '00:00', e: '06:00', t: 'Nuit Gazelle', h: 'Programmation musicale', type: 'Musique', d: 'La playlist de la nuit, sans interruption.', ar: { t: 'ليل غزالة', h: 'برمجة موسيقية', d: 'قائمة موسيقية طوال الليل.' } };
  function showAt(id, min) {
    min = ((min % 1440) + 1440) % 1440;
    return D.SCHEDULE[id].find((e) => toMin(e.s) <= min && min < toMin(e.e)) || NIGHT;
  }
  const liveShow = (id) => showAt(id, minOfDay());
  const heardShow = (id) => showAt(id, minOfDay() - (id === S.ch ? S.shift / 60 : 0));
  function progress(sh, min) {
    if (min == null) min = minOfDay();
    const s = toMin(sh.s), e = toMin(sh.e);
    return Math.max(0, Math.min(100, (min - s) / (e - s) * 100));
  }
  function nextShow(id) {
    const list = D.SCHEDULE[id], m = minOfDay();
    return list.find((e) => toMin(e.s) > m) || list[0];
  }
  const showTitle = (sh) => L(sh, 't');
  const showHost = (sh) => L(sh, 'h');
  const showDesc = (sh) => L(sh, 'd');
  const isMusicHost = (sh) => /^Programmation/.test(sh.h);
  const hostLine = (sh) => (isMusicHost(sh) ? (isAr() ? 'برمجة موسيقية' : sh.h) : (isAr() ? 'مع ' : 'avec ') + showHost(sh));
  /* Titre en cours : seulement pendant les émissions musicales du moment de démo */
  function nowPlaying(id) {
    const np = D.NOW_PLAYING[id];
    if (!np) return null;
    const sh = liveShow(id);
    if ((id === '98fm' && sh.s === '13:00') || (id === 'musique' && sh.s === '12:00')) return np;
    return null;
  }
  const totalListeners = () => CH.reduce((a, c) => a + S.listeners[c.id], 0);

  /* Fil Gazelle */
  const TICKER = [
    { c: 'Flash', ar: 'عاجل', tc: '#F27A7F', fr: 'Quartiers Nord : les habitants réclament plus de bus le soir, débat jeudi dans L’Agora', a: 'الأحياء الشمالية: السكان يطالبون بمزيد من الحافلات مساءً' },
    { c: 'Dédicace', ar: 'إهداء', tc: '#5DCB8A', fr: 'Samia (13015) pour sa mère à Oran : « Yemma, tu nous manques ! »', a: 'سامية (13015) إلى أمها في وهران: « يمّا، اشتقنا إليك! »' },
    { c: 'Météo', ar: 'الطقس', tc: '#6BB3EA', fr: 'Marseille 12 °C, mistral à 60 km/h, soleil toute la journée', a: 'مرسيليا 12 درجة، رياح الميسترال 60 كم/س، شمس طوال اليوم' },
    { c: 'RTM', ar: 'النقل', tc: '#F2BC55', fr: 'Métro M2 : trafic normal · Bus 49 dévié à cause des travaux', a: 'الميترو M2: حركة عادية · الحافلة 49 محوّلة بسبب الأشغال' },
    { c: 'Port', ar: 'الميناء', tc: '#6BB3EA', fr: 'Ferry pour Alger : embarquement en cours, terminal A', a: 'العبّارة نحو الجزائر: الصعود جارٍ، المحطة A' },
    { c: 'Solidarité', ar: 'تضامن', tc: '#5DCB8A', fr: 'Collecte de couvertures toute la semaine dans le 3e : on compte sur vous', a: 'جمع البطانيات طوال الأسبوع في الدائرة 3: نعتمد عليكم' },
    { c: 'Agenda', ar: 'أجندة', tc: '#F2BC55', fr: 'Nuit du chaâbi samedi à Belsunce, en direct sur la 98 FM', a: 'ليلة الشعبي يوم السبت في بلزونس، على المباشر عبر 98 إف إم' }
  ];

  root.GZ = {
    D, I, P, t, L, esc, typo, $, $$, pad, nf, isAr, isZgh, toMin, hhmm, hms, clock, dur, initials, arrLabel,
    S, SIM, nowAbs, secOfDay, minOfDay, setSimTime, simDate, dateLong, dateShort, dateTag, hijri, WD, MO, WD_AR, MO_AR,
    PRAYERS, PR, SALAT, pName, times, nextPrayer, currentPrayer, QIBLA,
    CH, chById, chStyle, chName, chShort, chTheme, showAt, liveShow, heardShow, progress, nextShow,
    showTitle, showHost, showDesc, isMusicHost, hostLine, nowPlaying, totalListeners, TICKER
  };
})(window);

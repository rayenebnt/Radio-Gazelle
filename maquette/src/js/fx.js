/* Animations légères : motion design du panneau « Choisissez votre antenne » et inclinaison 3D des cartes.
   (Les ondes des antennes, la mer de motifs et la mer du lecteur plein écran sont en CSS, calculées par la carte graphique.)
   Règles de sobriété, pour que le site reste fluide une fois en ligne :
   - aucune boucle d'animation permanente en JavaScript : ce qui bouge en continu est en CSS (transform, opacity) ;
   - JavaScript ne sert qu'aux gestes : la surbrillance qui glisse d'une antenne à l'autre, l'onde de choc du bouton lecture,
     les compteurs qui défilent à l'arrivée puis glissent à chaque mise à jour ;
   - rien ne tourne hors de l'écran (IntersectionObserver) ni dans un onglet caché ;
   - « réduire les animations » (réglage du système ou panneau de démo) : tout reste immobile. */
(function (G) {
  'use strict';
  const { S, nf } = G;
  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const reduced = () => !!(S.noMotion || (mq && mq.matches));
  const EASE = 'cubic-bezier(.22, 1, .36, 1)';

  /* ---------- Panneau des antennes ---------- */
  let box = null;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle('is-off', !e.isIntersecting));
  }) : null;
  const ro = 'ResizeObserver' in window ? new ResizeObserver(() => { if (box && box.isConnected) antHl(box, false); }) : null;

  /* La surbrillance de l'antenne choisie glisse d'une ligne à l'autre, comme une goutte :
     le bord avant part le premier, le bord arrière suit, puis elle se reforme sur la nouvelle ligne. */
  function antHl(root, animate) {
    const list = root.querySelector('.ant-list'), hl = list && list.querySelector('.ant-hl'), row = list && list.querySelector('.ant.is-active');
    if (!hl || !row || !row.offsetHeight) return;
    const to = { x: row.offsetLeft, y: row.offsetTop, w: row.offsetWidth, h: row.offsetHeight };
    let from = null;
    if (animate && hl.__placed && !reduced() && hl.animate) {
      const lr = list.getBoundingClientRect(), hr = hl.getBoundingClientRect();
      from = { x: hr.left - lr.left, y: hr.top - lr.top, w: hr.width, h: hr.height };
    }
    if (hl.getAnimations) hl.getAnimations().forEach((a) => { if (a.id === 'glide') a.cancel(); });
    hl.style.setProperty('--hl-c', row.style.getPropertyValue('--c'));
    hl.style.transform = 'translate(' + to.x + 'px,' + to.y + 'px)';
    hl.style.width = to.w + 'px';
    hl.style.height = to.h + 'px';
    hl.__placed = true;
    list.classList.add('has-hl');
    if (!from || (Math.abs(from.y - to.y) < 1 && Math.abs(from.x - to.x) < 1)) return;
    const down = to.y >= from.y, kf = [], N = 10;
    for (let k = 0; k <= N; k++) {
      const t = k / N;
      const lead = 1 - Math.pow(1 - t, 3.4);
      const trail = t < 0.14 ? 0 : 1 - Math.pow(1 - (t - 0.14) / 0.86, 2.4);
      const top = from.y + (to.y - from.y) * (down ? trail : lead);
      const bottom = from.y + from.h + (to.y + to.h - from.y - from.h) * (down ? lead : trail);
      kf.push({ transform: 'translate(' + (from.x + (to.x - from.x) * lead).toFixed(1) + 'px,' + top.toFixed(1) + 'px)',
        width: (from.w + (to.w - from.w) * lead).toFixed(1) + 'px', height: (bottom - top).toFixed(1) + 'px' });
    }
    hl.animate(kf, { duration: 560, easing: 'linear', id: 'glide' });
  }

  /* Onde de choc quand une antenne se met à jouer */
  function ring(btn) {
    const r = btn && btn.querySelector('.pp-ring');
    if (!r || reduced() || !r.animate) return;
    r.animate([{ transform: 'scale(.85)', opacity: 0.6 }, { transform: 'scale(1.95)', opacity: 0 }], { duration: 720, easing: 'cubic-bezier(.2, .7, .3, 1)' });
  }

  /* Compteurs : ils défilent à l'arrivée, puis glissent d'un cran à chaque mise à jour */
  function countUp(el, target, delay) {
    const t0 = performance.now() + delay, D = 1300;
    el.textContent = nf(0);
    const step = (now) => {
      const k = Math.max(0, Math.min(1, (now - t0) / D));
      const v = nf(target() * (1 - Math.pow(1 - k, 3)));
      if (el.textContent !== v) el.textContent = v;
      if (k < 1 && el.isConnected) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function roll(el, up) {
    if (reduced() || !el.animate || document.documentElement.classList.contains('is-locked') || !el.closest('.antennas:not(.is-off):not(.is-intro)')) return;
    el.animate([{ transform: 'translateY(' + (up ? 50 : -50) + '%)', opacity: 0.15 }, { transform: 'none', opacity: 1 }], { duration: 340, easing: EASE });
  }

  function initAntennas(el) {
    if (box && box !== el) {
      if (io) io.unobserve(box);
      if (ro) ro.disconnect();
    }
    box = el;
    if (io) io.observe(el);
    if (ro) ro.observe(el.querySelector('.ant-list'));
    antHl(el, false);
    /* Entrée en scène, une seule fois par visite : le panneau monte, les antennes arrivent l'une après l'autre,
       les barres se tracent, les ondes s'allument, les compteurs défilent. */
    if (el.classList.contains('is-intro')) {
      /* (au démarrage, la page est dessinée deux fois de suite : l'entrée en scène est jouée par le panneau qui reste affiché) */
      requestAnimationFrame(() => { if (el.isConnected) S.antIntro = true; });
      el.querySelectorAll('[data-total]').forEach((n) => countUp(n, () => G.totalListeners(), 240));
      el.querySelectorAll('[data-listeners]').forEach((n, i) => countUp(n, () => S.listeners[n.dataset.listeners], 380 + i * 85));
      setTimeout(() => el.classList.remove('is-intro'), 2700);
    }
  }

  /* ---------- Inclinaison 3D des cartes (souris uniquement, une carte à la fois) ---------- */
  const fine = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
  let tiltEl = null, tiltRaf = 0, tiltEv = null;
  function untilt() {
    if (!tiltEl) return;
    tiltEl.classList.remove('is-tilting');
    tiltEl.style.removeProperty('--rx'); tiltEl.style.removeProperty('--ry');
    tiltEl = null;
  }
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !fine || !fine.matches || reduced()) { untilt(); return; }
    tiltEv = e;
    if (tiltRaf) return;
    tiltRaf = requestAnimationFrame(() => {
      tiltRaf = 0;
      const el = tiltEv.target.closest && tiltEv.target.closest('[data-tilt]');
      if (el !== tiltEl) untilt();
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (tiltEv.clientX - r.left) / r.width - 0.5, py = (tiltEv.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--rx', (-py * 5).toFixed(2) + 'deg');
      el.style.setProperty('--ry', (px * 6).toFixed(2) + 'deg');
      el.classList.add('is-tilting');
      tiltEl = el;
    });
  }, { passive: true });
  document.addEventListener('pointerleave', untilt);

  /* ---------- Branchement après chaque rendu ---------- */
  function scan(root) {
    const scope = root || document;
    const el = scope.matches && scope.matches('.antennas') ? scope : scope.querySelector('.antennas');
    if (el) initAntennas(el);
  }
  G.FX = { scan, reduced, antHl, ring, roll };
})(window.GZ);

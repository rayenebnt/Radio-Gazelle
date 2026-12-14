/* Icônes au trait (grille 24, trait 1,75) et illustrations SVG de la maquette. */
(function (root) {
  'use strict';

  var P = {
    play: '<path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.4-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z"/>',
    pause: '<rect x="6" y="4" width="4.5" height="16" rx="1.2"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.2"/>',
    stop: '<rect x="5" y="5" width="14" height="14" rx="2.5"/>',
    volume: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4"/><path d="m15.4 6.5-6.8 4"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    crescent: '<path d="M14.5 3.2A8.8 8.8 0 1 0 20.8 16 7.2 7.2 0 0 1 14.5 3.2Z"/><path d="m18.6 5.2.55 1.35 1.35.55-1.35.55-.55 1.35-.55-1.35-1.35-.55 1.35-.55Z"/>',
    cast: '<path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><path d="M2 12a9 9 0 0 1 8 8"/><path d="M2 16a5 5 0 0 1 4 4"/><path d="M2 20h.01"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>', chevronUp: '<path d="m18 15-6-6-6 6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>', chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.6-4.6"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><path d="M12 18v4"/><path d="M8.5 22h7"/>',
    headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    radio: '<path d="M4.9 19.1a10 10 0 0 1 0-14.2"/><path d="M7.8 16.2a6 6 0 0 1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.5"/><path d="M19.1 4.9a10 10 0 0 1 0 14.2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l3.5 2"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>', minus: '<path d="M5 12h14"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    compass: '<circle cx="12" cy="12" r="9.5"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.3 17.7-1.4 1.4"/><path d="m19.1 4.9-1.4 1.4"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z"/>',
    cloudSun: '<path d="M12 2v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="M20 12h2"/><path d="m19.1 4.9-1.4 1.4"/><path d="M15.9 13A4.5 4.5 0 0 0 8.4 9.4"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
    wind: '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
    sliders: '<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>',
    globe: '<circle cx="12" cy="12" r="9.5"/><path d="M12 2.5a14.5 14.5 0 0 0 0 19 14.5 14.5 0 0 0 0-19"/><path d="M2.5 12h19"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="m22 7-9 5.7a2 2 0 0 1-2 0L2 7"/>',
    instagram: '<rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z"/>',
    youtube: '<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3Z"/>',
    tiktok: '<path d="M15.5 3c.4 2.4 2 4 4.5 4.3v3.2a7.6 7.6 0 0 1-4.5-1.5v6.5A5.5 5.5 0 1 1 10 10v3.3a2.3 2.3 0 1 0 2.3 2.3V3Z"/>',
    whatsapp: '<path d="M3 21l1.6-3.8a9 9 0 1 1 3.5 2.9Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.3-1.7-1-.9.8c-1-.4-2-1.4-2.4-2.4l.8-.9-1-1.7Z"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22"/><path d="M14 14.7V17c0 .6.5 1 1 1.2 1.1.6 2 2 2 3.8"/><path d="M18 2H6v7a6 6 0 0 0 12 0Z"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    news: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8Z"/>',
    handHeart: '<path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.8-2.9l-4.2 3.9"/><path d="m2 15 6 6"/><path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.7 2.7 0 0 0 16 4a2.8 2.8 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z"/>',
    ship: '<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.4 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.9 5.3 2.8 7.8"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2Z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7Z"/>',
    info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    rewind: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    back30: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M10.2 10.2h1.6v4.6"/><path d="M14.2 10.2c1.2 0 1.6.9 1.6 2.3s-.4 2.3-1.6 2.3-1.6-.9-1.6-2.3.4-2.3 1.6-2.3Z"/>',
    video: '<path d="m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    captions: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M7 15h4"/><path d="M15 15h2"/><path d="M7 11h2"/><path d="M13 11h4"/>',
    gauge: '<path d="m12 14 4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    megaphone: '<path d="m3 11 18-5v12L3 14Z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    landmark: '<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="m12 2 8 5H4Z"/>',
    store: '<path d="m2 7 4.4-4.4A2 2 0 0 1 7.8 2h8.4a2 2 0 0 1 1.4.6L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-2-1 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-2 1 2 2 0 0 1-2-2Z"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    lantern: '<path d="M9 3h6"/><path d="M12 3v2"/><path d="M8.5 7h7l1.5 2.5v7L15.5 19h-7L7 16.5v-7Z"/><path d="M10 22h4"/><path d="M12 19v3"/><path d="M12 10v5"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    ball: '<circle cx="12" cy="12" r="9.5"/><path d="m12 7.5 4 2.9-1.5 4.6h-5L8 10.4Z"/><path d="M12 2.5v5"/><path d="m16 10.4 4.8-1.6"/><path d="m14.5 15 2.9 4"/><path d="m9.5 15-2.9 4"/><path d="M8 10.4 3.2 8.8"/>',
    filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5Z"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    maximize: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>',
    timer: '<path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/>',
    thumbsUp: '<path d="M7 10v12"/><path d="M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9Z"/>',
    graduation: '<path d="M21.4 10.9a1 1 0 0 0 0-1.8l-8.6-3.9a2 2 0 0 0-1.7 0L2.6 9.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.7 0Z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2.5"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    scale: '<path d="m16 16 3-8 3 8c-.9.6-1.9 1-3 1s-2.1-.4-3-1Z"/><path d="m2 16 3-8 3 8c-.9.6-1.9 1-3 1s-2.1-.4-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    trendUp: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    trendDown: '<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',
    languages: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
    smartphone: '<rect x="5" y="2" width="14" height="20" rx="2.5"/><path d="M12 18h.01"/>',
    speaker: '<rect x="4" y="2" width="16" height="20" rx="2.5"/><path d="M12 6h.01"/><circle cx="12" cy="14" r="4"/><path d="M12 14h.01"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2.5"/><path d="M8 21h8"/><path d="M12 17v4"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/>',
    audio: '<path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/>',
    podcast: '<path d="M16.9 18.6a9 9 0 1 0-9.8 0"/><path d="M8 14a5 5 0 1 1 8 0"/><circle cx="12" cy="11" r="1"/><path d="M13 17a1 1 0 1 0-2 0l.5 4.5a.5.5 0 1 0 1 0Z"/>',
    map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15"/><path d="M15 6v15"/>',
    more: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
    euro: '<path d="M4 10h12"/><path d="M4 14h9"/><path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2"/>',
    bus: '<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
    feather: '<path d="M20.2 12.2A6 6 0 0 0 11.7 3.7L5 10.5V19h8.5Z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',
    mosque: '<path d="M4 21V11"/><path d="M4 8.5V7"/><path d="M3 11h2"/><path d="M8 21v-5a4 4 0 0 1 8 0v5"/><path d="M7 21h14"/><path d="M20 21v-8"/><path d="M9 12a3 3 0 0 1 6 0"/><path d="M12 6v3"/><path d="M8.5 12h7"/>',
    accessibility: '<circle cx="12" cy="4.5" r="2"/><path d="M5 8.5l7 1.5 7-1.5"/><path d="M12 10v4.5l-3 6.5"/><path d="M12 14.5l3 6.5"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    refresh: '<path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/>'
  };
  var FILLED = { play: 1, pause: 1, stop: 1 };
  var FLIP = { chevronRight: 1, chevronLeft: 1, arrowRight: 1, send: 1, external: 1 };

  function ic(name, cls, label) {
    var inner = P[name] || P.info;
    var filled = FILLED[name];
    return '<svg class="ic' + (FLIP[name] ? ' flip-rtl' : '') + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24"' +
      (filled ? ' fill="currentColor" stroke="none"' : ' fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"') +
      (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true"') + '>' + inner + '</svg>';
  }

  /* Logo provisoire : gazelle verte, arcs rouge et vert. variant 'dark' = verts éclaircis pour fonds sombres */
  function logoMark(cls, variant) {
    var g1 = variant === 'dark' ? '#2FA562' : '#0F7A3D';
    var g2 = variant === 'dark' ? '#1E8A4C' : '#0B5C2E';
    var eye = variant === 'dark' ? '#0E1512' : '#FAF7F2';
    return '<svg class="logo-mark' + (cls ? ' ' + cls : '') + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<path d="M19 46 C 7 62, 9 86, 33 97.5 C 20 85, 16 66, 19 46 Z" fill="#D52B32"/>' +
      '<path d="M22 93.5 C 44 103, 74 98.5, 94 77 C 77 92, 50 97.5, 22 93.5 Z" fill="' + g1 + '"/>' +
      '<path d="M44.5 36.5 C 38 28, 34 19, 35 10 C 35.5 6, 37.5 3, 40.8 2.2 C 38.8 4.4, 38 7.2, 38.2 10.6 C 38.8 18.5, 42.6 27, 48.6 35 Z" fill="' + g2 + '"/>' +
      '<path d="M49.6 34.4 C 44.6 26.2, 41.6 17.2, 42.6 9 C 43.1 5.2, 45.1 2.6, 48.7 1.6 C 46.6 3.9, 45.6 6.6, 45.9 10 C 46.5 17.4, 49.6 25.4, 54 33.4 Z" fill="' + g1 + '"/>' +
      '<path d="M46.5 38.5 C 39.5 32, 31.5 30, 23.5 31.5 C 29.5 38, 37.5 41, 46 42 Z" fill="' + g2 + '"/>' +
      '<path d="M30 97 C 31 79, 33 62, 38 51 C 41 44, 45 38, 50 34.8 C 55.5 32, 60.5 34.2, 65 39.2 C 70.5 45.5, 76.5 51.5, 81.4 55.6 C 84.2 58, 83.6 61.4, 80.4 62.2 C 75.5 63.2, 68.5 61.6, 62 61.6 C 57.2 64.6, 54.2 75, 53.6 97 Z" fill="' + g1 + '"/>' +
      '<path d="M55.5 43.6 C 57.4 41.6, 60.6 41.4, 62.6 43.6 C 60.8 45.6, 57.6 45.8, 55.5 43.6 Z" fill="' + eye + '" transform="rotate(24 59 43.6)"/>' +
      '<circle cx="59.4" cy="43.7" r="1.15" fill="#0B3A1F"/>' +
      '<path d="M63.2 47.2 C 68.2 50.8, 73.4 54.4, 78.6 57.4" fill="none" stroke="' + eye + '" stroke-width="1.4" stroke-linecap="round"/>' +
      '</svg>';
  }

  /* Notre-Dame-de-la-Garde (la Bonne Mère) sur sa colline — silhouette */
  function ndg(cls) {
    return '<svg class="ndg' + (cls ? ' ' + cls : '') + '" viewBox="0 0 240 150" aria-hidden="true" fill="currentColor">' +
      '<path d="M0 150 L0 128 C 26 118, 52 108, 80 104 L 160 104 C 188 108, 214 118, 240 126 L240 150 Z"/>' +
      '<path d="M66 106 L66 92 L72 92 L72 88 L80 88 L80 92 L160 92 L160 88 L168 88 L168 92 L174 92 L174 106 Z"/>' +
      '<path d="M90 92 L90 70 L150 70 L150 92 Z"/>' +
      '<path d="M128 70 C 128 60, 133 54, 140 54 C 147 54, 152 60, 152 70 Z"/>' +
      '<rect x="138.6" y="47" width="2.8" height="8"/>' +
      '<path d="M97 92 L97 40 L115 40 L115 92 Z"/>' +
      '<path d="M99 40 L99 33 L113 33 L113 40 Z"/>' +
      '<path d="M101 33 C 101 28, 103.5 25, 106 25 C 108.5 25, 111 28, 111 33 Z"/>' +
      '<rect x="104.4" y="18" width="3.2" height="8"/>' +
      '<path d="M104 18 L105 7.5 C 105.2 5.5, 106.8 5.5, 107 7.5 L108 18 Z"/>' +
      '<circle cx="106" cy="5.2" r="1.9"/>' +
      '<path d="M101.5 50 a2.5 2.5 0 0 1 5 0 v7 h-5Z M105.5 50 a2.5 2.5 0 0 1 5 0 v7 h-5Z" fill="var(--ndg-window, rgba(255,255,255,.35))"/>' +
      '<path d="M96 78 a3 3 0 0 1 6 0 v8 h-6Z M108 78 a3 3 0 0 1 6 0 v8 h-6Z M120 78 a3 3 0 0 1 6 0 v8 h-6Z M132 78 a3 3 0 0 1 6 0 v8 h-6Z" fill="var(--ndg-window, rgba(255,255,255,.35))"/>' +
      '</svg>';
  }

  /* Studio vitré, inspiré du visuel du client */
  function studio(ch) {
    var c = ch.color;
    return '<svg class="studio-art" viewBox="0 0 320 190" aria-hidden="true">' +
      '<defs><linearGradient id="glass-' + ch.id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#fff" stop-opacity=".18"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>' +
      '<rect width="320" height="190" fill="#F1E6D6"/>' +
      '<g opacity=".55" stroke="#C99A69" stroke-width="5">' + [262, 274, 286, 298, 310].map(function (x) { return '<line x1="' + x + '" y1="0" x2="' + x + '" y2="190"/>'; }).join('') + '</g>' +
      '<rect x="104" y="22" width="112" height="58" rx="8" fill="#fff" stroke="#E6D6C0"/>' +
      '<g transform="translate(112 28) scale(.46)">' + logoMarkInner() + '</g>' +
      '<text x="162" y="47" font-family="Montserrat, sans-serif" font-weight="800" font-size="13" fill="#0F7A3D">Radio</text>' +
      '<text x="162" y="61" font-family="Montserrat, sans-serif" font-weight="800" font-size="13" fill="#D52B32">Gazelle</text>' +
      '<rect x="162" y="66" width="44" height="7" rx="3.5" fill="' + c + '"/>' +
      '<g fill="#3E8E4E"><ellipse cx="28" cy="96" rx="9" ry="22" transform="rotate(-24 28 96)"/><ellipse cx="44" cy="92" rx="8" ry="24" transform="rotate(14 44 92)"/><ellipse cx="36" cy="84" rx="7" ry="22"/></g>' +
      '<path d="M24 112 h26 l-4 22 h-18 Z" fill="#E9E2D6" stroke="#D4C7B4"/>' +
      '<g fill="#1B2420"><rect x="84" y="96" width="44" height="40" rx="10"/><rect x="192" y="96" width="44" height="40" rx="10"/></g>' +
      '<rect x="136" y="102" width="48" height="30" rx="3" fill="#1E2A25"/><rect x="140" y="106" width="40" height="20" rx="2" fill="' + c + '" opacity=".55"/>' +
      '<path d="M0 134 H320 V150 H0 Z" fill="#B9824A"/><path d="M0 150 H320 V190 H0 Z" fill="#8E5F33"/>' +
      '<g stroke="#2A2F2C" stroke-width="3" fill="none" stroke-linecap="round"><path d="M96 134 L110 112 L122 100"/><path d="M224 134 L210 112 L198 100"/></g>' +
      '<g fill="#1F8F4A"><ellipse cx="126" cy="96" rx="9" ry="11" transform="rotate(35 126 96)"/><ellipse cx="194" cy="96" rx="9" ry="11" transform="rotate(-35 194 96)"/></g>' +
      '<rect width="320" height="190" fill="url(#glass-' + ch.id + ')"/>' +
      '</svg>';
  }
  function logoMarkInner() {
    return logoMark().replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  }

  /* Carte en points de la Méditerranée occidentale */
  var LAND = [
    [[-10.4, 29], [-10.2, 29.4], [-9.8, 29.9], [-9.6, 30.4], [-9.85, 30.9], [-9.8, 31.5], [-9.3, 32.3], [-8.6, 33.2], [-7.6, 33.6], [-6.8, 34.05], [-6.6, 34.3], [-6.2, 35.2], [-5.9, 35.8], [-5.3, 35.9], [-5.2, 35.5], [-4.4, 35.2], [-3.9, 35.25], [-2.9, 35.2], [-2.2, 35.1], [-1.4, 35.3], [-0.6, 35.75], [0.1, 35.95], [1.3, 36.5], [2.2, 36.6], [3.05, 36.8], [3.9, 36.9], [5.1, 36.75], [5.8, 36.82], [6.5, 37.05], [6.9, 36.9], [7.75, 36.95], [8.6, 36.95], [9.85, 37.3], [10.3, 36.9], [11.1, 37.05], [10.6, 36.4], [10.6, 35.8], [11.05, 35.5], [10.75, 34.75], [10.1, 33.9], [10.9, 33.75], [11.2, 33.2], [12.2, 32.85], [13.2, 32.9], [14.3, 32.6], [15.2, 32.35], [15.6, 31.6], [16.6, 31.2], [18.3, 30.6], [19, 30.3], [20, 30.9], [20.1, 31.8], [20.6, 32.4], [21, 32.6], [21, 29]],
    [[1.4, 50], [21, 50], [21, 39], [20.2, 39.5], [19.9, 39.9], [19.4, 40.5], [19.45, 41.3], [19.4, 41.85], [18.9, 42.25], [18.1, 42.65], [17.4, 43.05], [16.45, 43.5], [15.9, 43.65], [15.2, 44.1], [14.5, 45.3], [13.9, 44.8], [13.6, 45.3], [13.75, 45.65], [13.1, 45.75], [12.4, 45.45], [12.3, 44.9], [12.4, 44.2], [13.5, 43.6], [14.2, 42.45], [15.1, 41.95], [16.1, 41.9], [16.2, 41.6], [16.9, 41.15], [17.95, 40.65], [18.5, 40.15], [18.35, 39.8], [17.9, 40.25], [17.2, 40.45], [16.5, 39.75], [17.15, 39.08], [16.55, 38.45], [16.05, 37.95], [15.65, 38.1], [15.85, 38.6], [16.05, 39.3], [15.75, 39.9], [15.6, 40.05], [14.75, 40.65], [14.35, 40.6], [14.25, 40.85], [13.9, 41.1], [13.55, 41.2], [12.95, 41.3], [12.6, 41.45], [12.25, 41.75], [11.8, 42.1], [11.1, 42.4], [10.5, 42.95], [10.5, 43.4], [10.3, 43.6], [10.15, 44], [9.8, 44.1], [8.9, 44.4], [8.2, 43.9], [7.5, 43.78], [7.25, 43.7], [6.95, 43.55], [6.65, 43.25], [6.2, 43.1], [5.95, 43.1], [5.4, 43.2], [5.35, 43.3], [5, 43.35], [4.65, 43.4], [4.2, 43.47], [3.7, 43.4], [3.25, 43.2], [3.05, 42.9], [3.15, 42.45], [3.25, 42.25], [3.2, 41.9], [2.8, 41.65], [2.2, 41.4], [1.65, 41.2], [1.15, 41.07], [0.9, 40.75], [0.3, 40.2], [0, 39.85], [-0.3, 39.45], [0, 38.95], [0.22, 38.75], [-0.45, 38.35], [-0.75, 37.9], [-0.95, 37.6], [-1.6, 37.4], [-2.15, 36.75], [-2.45, 36.85], [-3.5, 36.7], [-4.4, 36.72], [-5, 36.45], [-5.35, 36.15], [-5.6, 36], [-6, 36.25], [-6.3, 36.5], [-6.4, 36.8], [-6.95, 37.2], [-7.4, 37.18], [-7.95, 37], [-8.6, 37.1], [-8.95, 37], [-8.8, 37.9], [-8.9, 38.5], [-9.4, 38.7], [-9.5, 38.8], [-9.35, 39.35], [-8.9, 40.1], [-8.65, 41.15], [-8.85, 42.1], [-9.25, 42.9], [-8.4, 43.35], [-7.7, 43.75], [-6.5, 43.55], [-5.7, 43.55], [-3.8, 43.45], [-3, 43.35], [-1.8, 43.38], [-1.5, 43.5], [-1.25, 44.6], [-1.2, 45.6], [-1.15, 46.15], [-2, 46.8], [-2.2, 47.25], [-2.9, 47.5], [-3.4, 47.7], [-4.1, 47.85], [-4.7, 48.05], [-4.75, 48.4], [-4.4, 48.65], [-3, 48.8], [-2, 48.65], [-1.6, 48.8], [-1.9, 49.7], [-1.2, 49.65], [-1.1, 49.35], [-0.2, 49.3], [0.1, 49.5], [1.1, 49.93]],
    [[9.4, 43], [9.55, 42.7], [9.55, 42.1], [9.25, 41.4], [8.8, 41.6], [8.6, 41.95], [8.6, 42.4], [8.9, 42.65], [9.3, 42.8]],
    [[8.2, 41.1], [9.2, 41.25], [9.65, 40.9], [9.75, 40], [9.6, 39.3], [9, 39.1], [8.4, 38.95], [8.4, 39.4], [8.5, 40], [8.4, 40.6], [8.2, 40.9]],
    [[12.4, 37.8], [13.36, 38.13], [14.5, 38.05], [15.65, 38.27], [15.1, 37.5], [15.3, 37.05], [15.1, 36.65], [14.5, 36.8], [13.6, 37.25], [12.6, 37.6]],
    [[2.35, 39.6], [3, 39.95], [3.45, 39.75], [3.2, 39.35], [2.7, 39.45]]
  ];
  var MAP = { lon0: -12, lat0: 50, k: 20, w: 660, h: 420 };
  function proj(lon, lat) { return [(lon - MAP.lon0) * MAP.k, (MAP.lat0 - lat) * MAP.k]; }
  function inPoly(x, y, poly) {
    var inside = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) inside = !inside;
    }
    return inside;
  }
  var dotsCache = null;
  function mapDots() {
    if (dotsCache) return dotsCache;
    var land = [], sea = [], step = 9;
    for (var y = step / 2; y < MAP.h; y += step) {
      for (var x = step / 2; x < MAP.w; x += step) {
        var lon = MAP.lon0 + x / MAP.k, lat = MAP.lat0 - y / MAP.k, isLand = false;
        for (var p = 0; p < LAND.length; p++) { if (inPoly(lon, lat, LAND[p])) { isLand = true; break; } }
        (isLand ? land : sea).push('M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'h0');
      }
    }
    dotsCache = { land: land.join(''), sea: sea.join('') };
    return dotsCache;
  }
  function medMap(cities, label) {
    var d = mapDots();
    var m = proj(5.37, 43.30);
    var arcs = '', pts = '';
    cities.forEach(function (c, i) {
      var p = proj(c.lon, c.lat);
      var r = 3 + Math.min(9, Math.sqrt(c.n) / 6);
      if (c.c !== 'Marseille') {
        var dx = p[0] - m[0], dy = p[1] - m[1], len = Math.sqrt(dx * dx + dy * dy) || 1;
        var cx = (m[0] + p[0]) / 2 - dy / len * len * 0.2, cy = (m[1] + p[1]) / 2 + dx / len * len * 0.2;
        arcs += '<path class="map-arc" style="animation-delay:' + (-i * 0.7) + 's" d="M' + m[0].toFixed(1) + ' ' + m[1].toFixed(1) + ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + '"/>';
      }
      pts += '<g class="map-city' + (c.main ? ' is-main' : '') + (c.c === 'Marseille' ? ' is-home' : '') + '" transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')">' +
        '<circle class="map-pulse" r="' + (r + 6).toFixed(1) + '" style="animation-delay:' + (-i * 0.45) + 's"/>' +
        '<circle class="map-dot" r="' + r.toFixed(1) + '"><title>' + c.label + ' · ' + c.n + '</title></circle>' +
        (c.main ? '<text class="map-label" x="' + (c.la === 'end' ? -(r + 5) : r + 5).toFixed(1) + '" y="4"' + (c.la === 'end' ? ' text-anchor="end"' : '') + '>' + c.label + '</text>' : '') + '</g>';
    });
    return '<svg class="med-map" viewBox="0 0 ' + MAP.w + ' ' + MAP.h + '" role="img" aria-label="' + label + '">' +
      '<path class="map-sea" d="' + d.sea + '"/><path class="map-land" d="' + d.land + '"/>' +
      '<g class="map-arcs">' + arcs + '</g>' + pts + '</svg>';
  }

  /* Boussole de la Qibla */
  function compass(bearing) {
    var ticks = '';
    for (var i = 0; i < 72; i++) {
      var a = i * 5, long = i % 6 === 0;
      ticks += '<line x1="100" y1="' + (long ? 14 : 18) + '" x2="100" y2="24" transform="rotate(' + a + ' 100 100)" stroke-width="' + (long ? 2 : 1) + '"/>';
    }
    return '<svg class="compass" viewBox="0 0 200 200" role="img" aria-label="Qibla : ' + bearing + ' degrés">' +
      '<circle cx="100" cy="100" r="92" class="compass-ring"/>' +
      '<g class="compass-ticks">' + ticks + '</g>' +
      '<g class="compass-letters"><text x="100" y="44">N</text><text x="160" y="105">E</text><text x="100" y="166">S</text><text x="40" y="105">O</text></g>' +
      '<g class="compass-needle" style="--b:' + bearing + 'deg">' +
      '<path d="M100 30 L108 100 L100 108 L92 100 Z" class="needle-n"/>' +
      '<path d="M100 170 L108 100 L100 92 L92 100 Z" class="needle-s"/>' +
      '<rect x="92" y="14" width="16" height="16" rx="2" class="kaaba"/><rect x="92" y="18" width="16" height="3" class="kaaba-band"/>' +
      '</g><circle cx="100" cy="100" r="6" class="compass-hub"/></svg>';
  }

  /* Décors saisonniers */
  function lanterns() {
    function one(x, h, s) {
      return '<g transform="translate(' + x + ' 0) scale(' + s + ')"><line x1="20" y1="0" x2="20" y2="' + h + '" stroke="#D4A84B" stroke-width="1.5"/>' +
        '<g transform="translate(0 ' + h + ')"><path d="M14 0h12l3 6H11Z" fill="#D4A84B"/><path d="M10 6h20l4 10v18l-4 10H10L6 34V16Z" fill="#F2C76B" opacity=".9"/>' +
        '<path d="M10 6h20l4 10v18l-4 10H10L6 34V16Z" fill="none" stroke="#B8862F" stroke-width="1.5"/><path d="M20 10v30M8 25h24" stroke="#B8862F" stroke-width="1.2"/>' +
        '<path d="M15 44h10l-2 5h-6Z" fill="#D4A84B"/></g></g>';
    }
    return '<svg class="lanterns" viewBox="0 0 160 120" aria-hidden="true">' + one(10, 30, 1) + one(62, 10, 0.8) + one(108, 44, 0.9) + '</svg>';
  }
  function bigCrescent() {
    return '<svg class="big-crescent" viewBox="0 0 120 120" aria-hidden="true"><path d="M78 12A50 50 0 1 0 108 92 41 41 0 0 1 78 12Z" fill="#D4A84B"/>' +
      '<path d="m96 30 2.4 5.6 5.6 2.4-5.6 2.4L96 46l-2.4-5.6L88 38l5.6-2.4Z" fill="#F6EFD9"/></svg>';
  }
  function amazighBand() {
    var s = '';
    for (var i = 0; i < 14; i++) {
      var x = i * 40;
      s += '<path d="M' + x + ' 20 l20 -14 l20 14 l-20 14 Z" fill="none" stroke="currentColor" stroke-width="2"/>' +
        '<path d="M' + (x + 20) + ' 13 v14 M' + (x + 13) + ' 20 h14" stroke="currentColor" stroke-width="2"/>';
    }
    return '<svg class="amazigh-band" viewBox="0 0 560 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + s + '</svg>';
  }
  /* Le yaz (ⵣ), symbole amazigh, rendu avec la police Noto Sans Tifinagh */
  function yaz() { return '<span class="yaz" lang="zgh" aria-hidden="true">ⵣ</span>'; }
  function waves(cls) {
    return '<svg class="waves' + (cls ? ' ' + cls : '') + '" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 24 C 120 8, 240 8, 360 24 S 600 40, 720 24 960 8, 1080 24 1320 40, 1440 24" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<path d="M0 36 C 120 20, 240 20, 360 36 S 600 52, 720 36 960 20, 1080 36 1320 52, 1440 36" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".5"/></svg>';
  }
  /* Bonnette de micro verte siglée (bouton « Laissez un vocal ») */
  function bonnette() {
    return '<svg class="bonnette" viewBox="0 0 120 170" aria-hidden="true">' +
      '<defs><radialGradient id="foam" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#3DBB6E"/><stop offset=".6" stop-color="#14833F"/><stop offset="1" stop-color="#0A5A2B"/></radialGradient>' +
      '<pattern id="foamdots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#000" opacity=".16"/></pattern></defs>' +
      '<rect x="44" y="104" width="32" height="56" rx="10" fill="#2A2F2C"/><rect x="50" y="112" width="20" height="3" rx="1.5" fill="#4A514D"/><rect x="50" y="120" width="20" height="3" rx="1.5" fill="#4A514D"/>' +
      '<ellipse cx="60" cy="62" rx="50" ry="56" fill="url(#foam)"/><ellipse cx="60" cy="62" rx="50" ry="56" fill="url(#foamdots)"/>' +
      '<text x="60" y="58" text-anchor="middle" font-family="Montserrat, sans-serif" font-weight="800" font-size="15" fill="#fff">Radio</text>' +
      '<text x="60" y="76" text-anchor="middle" font-family="Montserrat, sans-serif" font-weight="800" font-size="15" fill="#fff">Gazelle</text>' +
      '<text x="60" y="92" text-anchor="middle" font-family="Montserrat, sans-serif" font-weight="700" font-size="8.5" fill="#fff" opacity=".8">98 FM</text></svg>';
  }

  root.GZIcons = {
    ic: ic, logoMark: logoMark, ndg: ndg, studio: studio, medMap: medMap, proj: proj, compass: compass,
    lanterns: lanterns, bigCrescent: bigCrescent, amazighBand: amazighBand, yaz: yaz, waves: waves, bonnette: bonnette
  };
})(typeof window !== 'undefined' ? window : globalThis);

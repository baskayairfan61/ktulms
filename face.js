// Sanal hasta yüzü: hastanın yaşı, cinsiyeti ve adına göre çizilen SVG yüz.
// Konuşurken ağız oynar, göz kırpar, model düşünürken bakışı kayar. Ağ isteği ya da ağır model gerektirmez.
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rnd(seed) { return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
  var SKIN = ['#F6D7BF', '#EFC5A3', '#E3B08A', '#D49B73', '#C08560', '#A86F4C'];
  var HAIR = ['#2B1D16', '#3B2A20', '#4E3527', '#6B4A33', '#8A6142', '#1F1A17'];
  var GOWN = ['#9CCFDC', '#A9C7E8', '#B5D8C8'];
  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function c(v) { return Math.max(0, Math.min(255, Math.round(v * f))); }
    return '#' + ((1 << 24) + (c(r) << 16) + (c(g) << 8) + c(b)).toString(16).slice(1);
  }

  function svg(c, uid) {
    var R = rnd(hash(c.name + c.info));
    var female = /Kadın/.test(c.info), age = parseInt(c.info, 10) || 40;
    var skin = SKIN[Math.floor(R() * 4)];
    var hair = age >= 64 ? '#C9C6C2' : age >= 52 ? (R() < .5 ? '#8E8A86' : shade(HAIR[Math.floor(R() * HAIR.length)], 1.25)) : HAIR[Math.floor(R() * HAIR.length)];
    var gown = GOWN[Math.floor(R() * GOWN.length)], dark = shade(skin, .82), lip = shade(skin, .72);
    var glasses = age >= 50 && R() < .45, beard = !female && age >= 25 && R() < .35;
    var o = [];
    o.push('<svg viewBox="0 0 200 200" xmlns="' + NS + '" aria-hidden="true" focusable="false">');
    o.push('<defs><radialGradient id="bg' + uid + '" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#F3F8FB"/><stop offset="1" stop-color="#DCEAF1"/></radialGradient></defs>');
    o.push('<rect width="200" height="200" fill="url(#bg' + uid + ')"/>');
    o.push('<g class="f-body">');
    // omuzlar ve hasta önlüğü
    o.push('<path d="M22 200c4-34 30-50 78-50s74 16 78 50z" fill="' + gown + '"/>');
    o.push('<path d="M78 152c6 12 38 12 44 0" fill="none" stroke="' + shade(gown, .82) + '" stroke-width="3"/>');
    o.push('<g fill="' + shade(gown, .88) + '"><circle cx="50" cy="180" r="2.4"/><circle cx="70" cy="172" r="2.4"/><circle cx="132" cy="172" r="2.4"/><circle cx="152" cy="181" r="2.4"/><circle cx="100" cy="186" r="2.4"/></g>');
    o.push('<path d="M86 132h28v24c-8 6-20 6-28 0z" fill="' + dark + '"/>');
    o.push('</g><g class="f-head">');
    if (female) o.push('<path d="M54 84c0-32 20-50 46-50s46 18 46 50v' + (age >= 60 ? 22 : 46) + 'c0 8-6 12-12 12H66c-6 0-12-4-12-12z" fill="' + hair + '"/>');
    o.push('<ellipse cx="56" cy="98" rx="7" ry="11" fill="' + dark + '"/><ellipse cx="144" cy="98" rx="7" ry="11" fill="' + dark + '"/>');
    o.push('<ellipse cx="100" cy="92" rx="44" ry="52" fill="' + skin + '"/>');
    if (beard) o.push('<path d="M58 104c2 30 20 46 42 46s40-16 42-46c-6 14-18 22-42 22s-36-8-42-22z" fill="' + hair + '" opacity=".85"/>');
    // saç
    if (female) o.push('<path d="M55 90c-3-36 18-54 45-54 28 0 49 18 45 54-6-14-16-24-30-30-12 10-34 16-52 18-4 3-6 8-8 12z" fill="' + hair + '"/>');
    else if (age >= 58) o.push('<path d="M57 84c-1-10 1-18 5-24 4 8 4 18 3 26zM143 84c1-10-1-18-5-24-4 8-4 18-3 26z" fill="' + hair + '"/><path d="M68 52c18-12 46-12 64 0-20-4-44-4-64 0z" fill="' + hair + '" opacity=".7"/>');
    else o.push('<path d="M56 86c-4-34 18-50 44-50s48 14 44 50c-4-14-10-22-16-26-18 8-40 8-58 0-6 4-12 12-14 26z" fill="' + hair + '"/>');
    // yaşa göre çizgiler
    if (age >= 55) o.push('<g fill="none" stroke="' + shade(skin, .78) + '" stroke-width="1.4" stroke-linecap="round" opacity=".7"><path d="M80 58q20-5 40 0"/><path d="M84 65q16-4 32 0"/><path d="M74 112q-4 12 2 20"/><path d="M126 112q4 12-2 20"/></g>');
    // kaşlar (hafif endişeli)
    o.push('<g class="f-brows" fill="none" stroke="' + shade(hair === '#C9C6C2' ? '#8E8A86' : hair, 1) + '" stroke-width="3.6" stroke-linecap="round"><path d="M70 76q10-6 20-1"/><path d="M110 75q10-5 20 1"/></g>');
    // gözler
    o.push('<g class="f-eyes"><ellipse cx="80" cy="90" rx="8" ry="6" fill="#fff"/><ellipse cx="120" cy="90" rx="8" ry="6" fill="#fff"/>');
    o.push('<g class="f-iris" fill="#3A2A22"><circle cx="80" cy="90" r="4"/><circle cx="120" cy="90" r="4"/></g>');
    o.push('<g fill="#fff"><circle cx="81.6" cy="88.4" r="1.2"/><circle cx="121.6" cy="88.4" r="1.2"/></g></g>');
    if (glasses) o.push('<g fill="none" stroke="#3B3B3F" stroke-width="2.2"><rect x="66" y="80" width="28" height="20" rx="7"/><rect x="106" y="80" width="28" height="20" rx="7"/><path d="M94 89h12M66 88l-10-3M134 88l10-3"/></g>');
    // burun
    o.push('<path d="M100 92c-2 10-6 16-6 20 2 3 9 3 12 0" fill="none" stroke="' + shade(skin, .74) + '" stroke-width="2.2" stroke-linecap="round"/>');
    // ağız
    o.push('<path class="f-mouth" d="M87 124Q100 126 113 124Q100 128 87 124Z" fill="#7A2E2E" stroke="' + lip + '" stroke-width="2.4" stroke-linejoin="round"/>');
    o.push('</g></svg>');
    return o.join('');
  }

  function Face(el) {
    this.el = el; this.open = 0; this.target = 0; this.talking = false; this.thinking = false;
    this.nextSyl = 0; this.nextBlink = performance.now() + 1500; this.blinkUntil = 0;
  }
  Face.prototype.mount = function (c, uid) {
    this.el.innerHTML = svg(c, uid);
    this.mouth = this.el.querySelector('.f-mouth');
    this.eyes = this.el.querySelector('.f-eyes');
    this.iris = this.el.querySelector('.f-iris');
    this.head = this.el.querySelector('.f-head');
  };
  Face.prototype.frame = function (now, still) {
    if (!this.mouth) return;
    if (this.talking && now > this.nextSyl) {
      // hece ritmi: arada kısa kapanmalarla 80-150 ms'de bir yeni açıklık
      this.target = Math.random() < .18 ? .05 : .25 + Math.random() * .75;
      this.nextSyl = now + 80 + Math.random() * 70;
    } else if (!this.talking && now > this.nextSyl) this.target = 0;
    this.open += (this.target - this.open) * .45;
    var o = this.open, w = 13 + o * 2, up = 124 - o * 2, low = 126 + o * 16;
    this.mouth.setAttribute('d', 'M' + (100 - w) + ' 124Q100 ' + up + ' ' + (100 + w) + ' 124Q100 ' + low + ' ' + (100 - w) + ' 124Z');
    if (!still) {
      if (now > this.nextBlink) { this.blinkUntil = now + 130; this.nextBlink = now + 2400 + Math.random() * 3200; }
      this.eyes.style.transform = now < this.blinkUntil ? 'scaleY(.1)' : '';
      this.head.style.transform = 'translateY(' + (Math.sin(now / 900) * 1.2).toFixed(2) + 'px)' + (this.thinking ? ' rotate(-2deg)' : '');
    }
    this.iris.style.transform = this.thinking ? 'translate(3px,-3px)' : '';
  };

  var faces = [], raf = 0, still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function loop(now) { faces.forEach(function (f) { f.frame(now, still); }); raf = requestAnimationFrame(loop); }
  var labels = [];
  function setLabel(t) { labels.forEach(function (l) { l.textContent = t; }); }

  window.FACE = {
    init: function (ids, labelIds) {
      faces = ids.map(function (id) { var e = document.getElementById(id); return e ? new Face(e) : null; }).filter(Boolean);
      labels = (labelIds || []).map(function (id) { return document.getElementById(id); }).filter(Boolean);
      if (!raf) raf = requestAnimationFrame(loop);
    },
    build: function (c) { faces.forEach(function (f, i) { f.mount(c, i); }); setLabel('Dinliyor'); },
    talk: function (on) { faces.forEach(function (f) { f.talking = on; if (on) f.thinking = false; }); setLabel(on ? 'Konuşuyor' : 'Dinliyor'); },
    think: function (on) { faces.forEach(function (f) { f.thinking = on; }); if (on) setLabel('Düşünüyor'); else if (!faces[0] || !faces[0].talking) setLabel('Dinliyor'); },
    // Sessiz modda yazı akarken ağzı kısa süre oynat
    pulse: function () { var n = performance.now(); faces.forEach(function (f) { f.target = .3 + Math.random() * .6; f.nextSyl = n + 110; }); }
  };
})();

/* Shared helpers: DOM builder, theme, progress bar, background, reveal, nav menu. */
(function () {
  'use strict';
  var U = window.UI = {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarse = window.matchMedia('(pointer: coarse)').matches;
  var root = document.documentElement;
  U.reduce = reduce;
  U.coarse = coarse;

  U.$ = function (id) { return document.getElementById(id); };

  /* Only http(s) and mailto links from the data file are ever used. */
  U.safeUrl = function (u) { return /^(https?:\/\/|mailto:)/i.test(u || '') ? u : ''; };

  /* h('div', {class:'x', text:'hi'}, [child, 'text']) */
  U.h = function (tag, props, kids) {
    var n = document.createElement(tag);
    if (props) {
      for (var k in props) {
        var v = props[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = v;
        else n.setAttribute(k, v);
      }
    }
    (function add(list) {
      if (list === null || list === undefined || list === false) return;
      if (Array.isArray(list)) { list.forEach(add); return; }
      n.appendChild(typeof list === 'string' ? document.createTextNode(list) : list);
    })(kids);
    return n;
  };

  /* External link from data. Returns null if the URL is empty/unsafe. */
  U.ext = function (href, label, cls) {
    var u = U.safeUrl(href);
    if (!u) return null;
    var a = U.h('a', { href: u, class: cls || null, text: label });
    if (/^https?:/i.test(u)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    return a;
  };

  U.monthYear = function (iso) {
    var d = new Date(iso + 'T00:00:00');
    return isNaN(d) ? iso : d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
  };
  U.fullDate = function (iso) {
    var d = new Date(iso + 'T00:00:00');
    return isNaN(d) ? iso : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  U.fatal = function (file) {
    var box = U.h('div', { class: 'fatal', role: 'alert' }, [
      U.h('h2', { text: 'Portfolio data could not be loaded' }),
      U.h('p', { class: 'muted', text: 'The file "' + file + '" was not found or has a typing mistake. Make sure it is uploaded with this exact name and folder, then press Ctrl+F5. Press F12 and open Console to see the exact error.' })
    ]);
    document.body.insertBefore(box, document.body.firstChild);
  };

  /* ---------- theme ---------- */
  U.initTheme = function () {
    var btn = U.$('themeBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: ignore */ }
      if (U.onTheme) U.onTheme();
    });
  };

  /* ---------- mobile menu ---------- */
  U.initMenu = function () {
    var btn = U.$('menuBtn'), list = U.$('navList');
    if (!btn || !list) return;
    function close() { list.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function () {
      var open = list.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    list.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  };

  /* ---------- scroll progress ---------- */
  U.initProgress = function () {
    var bar = U.$('progress');
    if (!bar) return;
    function upd() {
      var max = root.scrollHeight - root.clientHeight;
      bar.style.width = (max > 0 ? root.scrollTop / max * 100 : 0) + '%';
    }
    window.addEventListener('scroll', upd, { passive: true });
    upd();
  };

  /* ---------- reveal on scroll + counters ---------- */
  function count(n) {
    var t = +n.dataset.count, st = null;
    if (reduce) { n.textContent = t; return; }
    (function f(ts) {
      if (!st) st = ts;
      var p = Math.min((ts - st) / 1100, 1);
      n.textContent = Math.round(t * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(f);
    })(performance.now());
  }
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var t = e.target;
      t.classList.add('show');
      if (t.matches('[data-count]')) count(t);
      t.querySelectorAll('[data-count]').forEach(count);
      io.unobserve(t);
    });
  }, { threshold: 0.12 }) : null;

  U.reveal = function (scope) {
    (scope || document).querySelectorAll('.reveal').forEach(function (n) {
      if (io) io.observe(n); else n.classList.add('show');
    });
  };

  /* ---------- cursor glow + subtle particle network ---------- */
  U.initBackground = function () {
    var glow = U.$('glow'), cv = U.$('bg');
    if (!reduce && !coarse && glow) {
      window.addEventListener('mousemove', function (e) { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }, { passive: true });
    }
    if (reduce || !cv) return;
    var ctx = cv.getContext('2d'), pts = [], W, H;
    function size() { W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; }
    size();
    window.addEventListener('resize', size);
    var N = window.innerWidth < 700 ? 22 : 44;
    for (var i = 0; i < N; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28 });
    var col = getComputedStyle(root).getPropertyValue('--accent').trim() || '#2ee6b6', frame = 0;
    U.onThemeBg = function () { col = getComputedStyle(root).getPropertyValue('--accent').trim() || col; };
    (function draw() {
      if (document.hidden) { requestAnimationFrame(draw); return; }
      if (++frame % 90 === 0) U.onThemeBg();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = col; ctx.strokeStyle = col;
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.globalAlpha = 0.32;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.5, 0, 6.283); ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 13000) {
            ctx.globalAlpha = (1 - d / 13000) * 0.13;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    })();
  };

  U.initAll = function () {
    U.initTheme(); U.initMenu(); U.initProgress(); U.initBackground();
  };
})();

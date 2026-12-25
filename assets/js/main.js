/* Renders the home page from data/data.js */
(function () {
  'use strict';
  var D = window.SITE, U = window.UI;
  if (!U) return;
  if (!D) { U.fatal('data/data.js'); return; }
  var h = U.h, $ = U.$;
  var P = D.profile, L = P.links || {};
  var today = new Date(); today.setHours(0, 0, 0, 0);

  var STAT = D.skillStatuses, rank = {};
  STAT.forEach(function (s, i) { rank[s.id] = i; });

  function statusLabel(id) { return ({ completed: 'Completed', 'in-development': 'In development', planned: 'Planned' })[id] || id; }
  function section(id, nodes) { var n = $(id); if (n) { n.textContent = ''; (Array.isArray(nodes) ? nodes : [nodes]).forEach(function (x) { if (x) n.appendChild(x); }); } }
  function emptyBox(text) { return h('div', { class: 'empty', text: text }); }

  /* ================= HERO ================= */
  document.title = P.name + ' | ' + (P.designation.split('|')[1] || 'Data Science').trim() + ' | Mathematics Graduate';
  $('initials').textContent = P.initials;
  $('navName').textContent = P.name;
  $('heroName').textContent = P.name;
  $('pillText').textContent = P.relocation;
  $('intro').textContent = P.intro;

  (function headline() {
    var el = $('heroHeadline'), acc = P.headlineAccent || '', i = acc ? P.headline.indexOf(acc) : -1;
    el.textContent = '';
    if (i > -1) {
      el.appendChild(document.createTextNode(P.headline.slice(0, i)));
      el.appendChild(h('span', { class: 'grad', text: acc }));
      el.appendChild(document.createTextNode(P.headline.slice(i + acc.length)));
    } else el.textContent = P.headline;
  })();

  (function typing() {
    var parts = P.designation.split('|').map(function (s) { return s.trim(); }).filter(Boolean);
    var el = $('typed'), w = 0, c = 0, del = false;
    if (U.reduce || !parts.length) { el.textContent = P.designation; return; }
    (function tick() {
      var word = parts[w];
      el.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1700); }
      if (del && c === 0) { del = false; w = (w + 1) % parts.length; }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 28 : 55);
    })();
  })();

  (function heroButtons() {
    var box = $('heroBtns');
    box.appendChild(h('a', { class: 'btn primary', href: '#projects', text: 'Explore My Projects' }));
    [[L.github, 'View GitHub'], [L.linkedin, 'Connect on LinkedIn']].forEach(function (x) {
      var a = U.ext(x[0], x[1], 'btn'); if (a) box.appendChild(a);
    });
    var r = U.ext(L.resume, 'Download Resume', 'btn');
    if (r) { r.setAttribute('download', ''); box.appendChild(r); }
  })();

  (function terminal() {
    var lines = [
      [['c', '# from linear algebra to business decisions']],
      [['k', 'import '], ['', 'numpy as np']],
      [['', 'beta = np.linalg.solve(X.T @ X, X.T @ y)']],
      [['c', '# normal equations:  (XᵀX) β = Xᵀy']],
      [['k', 'print'], ['', '('], ['s', '"question → data → decision"'], ['', ')']]
    ];
    var pre = $('term');
    function render(n, cursor) {
      pre.textContent = '';
      lines.slice(0, n).forEach(function (l, i) {
        l.forEach(function (seg) { pre.appendChild(seg[0] ? h('span', { class: seg[0], text: seg[1] }) : document.createTextNode(seg[1])); });
        if (i < n - 1) pre.appendChild(document.createTextNode('\n'));
      });
      if (cursor) pre.appendChild(h('span', { class: 'cursor' }));
    }
    if (U.reduce) { render(lines.length, false); return; }
    var i = 0;
    (function next() { if (i >= lines.length) return; i++; render(i, true); setTimeout(next, 850); })();
  })();

  /* ================= RECRUITER SNAPSHOT ================= */
  (function snapshot() {
    var verified = [];
    D.skills.forEach(function (c) { c.items.forEach(function (s) { if (rank[s.status] >= rank.practiced) verified.push(s.name); }); });
    var done = D.projects.filter(function (p) { return p.id === 'creditiq' && p.status === 'completed'; })[0];
    var phase = currentPhase();
    var edu = D.education[0];
    var items = [
      ['Who', [P.name, h('small', { text: P.currentRole + ' → Data Science' })]],
      ['Education', [edu ? edu.degree : '', edu && edu.year ? h('small', { text: edu.year }) : null]],
      ['Target roles', [P.targetRoles.primary.slice(0, 3).join(' · '), h('small', { text: 'Also open to ML / AI engineering roles' })]],
      ['Verified skills', [verified.slice(0, 5).join(' · '), verified.length > 5 ? h('small', { text: '+' + (verified.length - 5) + ' more, see Skills' }) : null]],
      ['Featured project', done ? [h('a', { href: 'project.html?id=' + encodeURIComponent(done.id), text: done.title }), h('small', { text: done.tools.slice(0, 5).join(' / ') })] : ['Coming soon']],
      ['Learning now', phase ? [phase.period + ': ' + phase.title, h('small', { text: phase.topics.slice(0, 3).join(' · ') })] : ['See Learning Journey']],
      ['Availability', [P.availability, h('small', { text: P.relocation })]],
      ['Contact', [
        L.email ? U.ext('mailto:' + L.email, L.email) : (U.ext(L.linkedin, 'LinkedIn message') || 'See contact section'),
        h('small', { text: P.location })
      ]]
    ];
    var box = $('snap');
    items.forEach(function (it) { box.appendChild(h('div', { class: 'snap-item' }, [h('h3', { text: it[0] }), h('p', null, it[1])])); });
  })();

  function phaseState(j) {
    if (j.state) return j.state;
    var s = new Date(j.start + 'T00:00:00'), e = new Date(j.end + 'T23:59:59');
    if (today < s) return 'next';
    if (today > e) return 'elapsed';
    return 'now';
  }
  function currentPhase() {
    var now = D.journey.filter(function (j) { return phaseState(j) === 'now'; })[0];
    return now || D.journey.filter(function (j) { return phaseState(j) === 'next'; })[0] || null;
  }

  /* ================= ABOUT ================= */
  D.about.paragraphs.forEach(function (t) { $('aboutText').appendChild(h('p', { text: t })); });
  $('roles').appendChild(h('h3', { text: 'Target roles' }));
  $('roles').appendChild(h('div', { class: 'tags' }, P.targetRoles.primary.map(function (r) { return h('span', { class: 'tag', text: r }); })));
  $('roles').appendChild(h('h3', { text: 'Also open to' }));
  $('roles').appendChild(h('div', { class: 'tags' }, P.targetRoles.alsoOpenTo.map(function (r) { return h('span', { class: 'tag', text: r }); })));
  D.about.strengths.forEach(function (s) { $('strengths').appendChild(h('div', { class: 'card' }, [h('h3', { text: s.title }), h('p', { text: s.text })])); });

  (function stats() {
    var cnt = function (st) { return D.projects.filter(function (p) { return p.status === st; }).length; };
    var practiced = 0;
    D.skills.forEach(function (c) { c.items.forEach(function (s) { if (rank[s.status] >= rank.practiced) practiced++; }); });
    var days = Math.max(0, Math.ceil((new Date(D.config.targetDate + 'T00:00:00') - today) / 86400000));
    [[cnt('completed'), 'Completed project'], [cnt('in-development'), 'In development'], [cnt('planned'), 'Planned projects'],
     [practiced, 'Skills practiced or beyond'], [days, 'Days to ' + D.config.targetLabel + ' readiness target']].forEach(function (s) {
      var b = h('b', { text: '0' }); b.dataset.count = s[0];
      $('stats').appendChild(h('div', { class: 'stat' }, [b, h('span', { text: s[1] })]));
    });
  })();

  /* ================= SKILLS ================= */
  (function skills() {
    var counts = {}, total = 0;
    STAT.forEach(function (s) { counts[s.id] = 0; });
    D.skills.forEach(function (c) { c.items.forEach(function (s) { counts[s.status]++; total++; }); });

    var leg = $('legend'), chips = [];
    function setFilter(id) {
      document.querySelectorAll('#skillGrid .skill-evidence').forEach(function (el) { el.hidden = true; });
      $('sumnote').textContent = id !== 'all' && !counts[id] ? 'No verified skills at this status. Select All to return.' : verified + ' skills demonstrated in completed projects. Select a skill to see its projects.';
      Array.prototype.forEach.call(leg.children, function (b) { b.classList.toggle('on', b.dataset.id === id); b.setAttribute('aria-pressed', b.dataset.id === id ? 'true' : 'false'); });
      chips.forEach(function (c) { c.el.classList.toggle('hide', id !== 'all' && c.status !== id); });
      document.querySelectorAll('#skillGrid .card').forEach(function (card) {
        card.style.display = card.querySelector('.chip:not(.hide)') ? '' : 'none';
      });
    }
    var all = h('button', { class: 'lg on', type: 'button', 'data-id': 'all', 'aria-pressed': 'true' }, 'All (' + total + ')');
    all.addEventListener('click', function () { setFilter('all'); });
    leg.appendChild(all);
    STAT.forEach(function (s) {
      var b = h('button', { class: 'lg', type: 'button', 'data-id': s.id, 'aria-pressed': 'false', title: s.desc }, [h('span', { class: 'sdot ' + s.id }), s.label + ' (' + counts[s.id] + ')']);
      b.addEventListener('click', function () { setFilter(s.id); });
      leg.appendChild(b);
    });

    var bar = $('sumbar');
    STAT.forEach(function (s) {
      if (!counts[s.id]) return;
      var seg = h('i', { title: s.label + ': ' + counts[s.id] });
      seg.style.width = (counts[s.id] / total * 100) + '%';
      seg.style.background = 'var(--s-' + s.id + ')';
      bar.appendChild(seg);
    });
    var verified = counts.practiced + counts.project + counts.interview;
    $('sumnote').textContent = verified + ' skills demonstrated in completed projects. Select a skill to see its projects.';

    D.skills.forEach(function (cat) {
      var wrap = h('div', { class: 'chips' });
      var evidence = h('p', { class: 'sumnote skill-evidence', 'aria-live': 'polite' });
      evidence.hidden = true;
      cat.items.forEach(function (s) {
        var lab = STAT[rank[s.status]].label;
        var chip = h('button', { type: 'button', class: 'chip', 'aria-label': s.name + ' - ' + lab + ' - ' + s.evidence, title: lab + (s.evidence ? ' · ' + s.evidence : '') }, [h('span', { class: 'sdot ' + s.status }), s.name]);
        chip.addEventListener('click', function () {
          var message = s.name + ' \u2014 ' + s.evidence;
          evidence.hidden = !evidence.hidden && evidence.textContent === message;
          evidence.textContent = message;
        });
        wrap.appendChild(chip);
        chips.push({ el: chip, status: s.status });
      });
      var card = h('div', { class: 'card reveal' }, [h('h3', { text: cat.category }), wrap, evidence]);
      $('skillGrid').appendChild(card);
    });
  })();

  /* ================= PROJECTS ================= */
  (function projects() {
    var grid = $('pgrid'), fbox = $('pfilters'), current = 'all';
    var svg = '<svg viewBox="0 0 300 130" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><polyline points="0,105 50,82 100,92 150,52 200,62 250,26 300,34"/><polyline points="0,120 60,110 120,113 180,88 240,92 300,70" opacity=".5"/></g></svg>';

    function card(p) {
      var th = h('div', { class: 'thumb' });
      if (p.image) th.appendChild(h('img', { src: p.image, alt: p.title + ' preview', loading: 'lazy' }));
      else { th.insertAdjacentHTML('beforeend', svg); th.appendChild(h('div', { class: 'big', text: p.number ? p.number : '✓' })); }
      th.appendChild(h('span', { class: 'badge ' + p.status, text: statusLabel(p.status) }));
      if (p.version) th.appendChild(h('span', { class: 'badge ver', text: p.version }));
      var tools = p.tools.slice(0, 5).map(function (t) { return h('span', { class: 'tag', text: t }); });
      if (p.tools.length > 5) tools.push(h('span', { class: 'tag', title: p.tools.slice(5).join(', '), text: '+' + (p.tools.length - 5) }));
      var a = h('a', { class: 'pcard reveal', href: 'project.html?id=' + encodeURIComponent(p.id), 'aria-label': p.title + ': view project details' }, [
        th,
        h('div', { class: 'pbody' }, [
          h('div', { class: 'cat', text: p.category }),
          h('h3', { text: p.title }),
          h('p', { text: p.summary }),
          h('div', { class: 'tags' }, tools),
          h('div', { class: 'pfoot' }, [h('span', { text: p.implemented.length + ' implemented · ' + p.proposed.length + ' proposed' }), h('span', { class: 'more', text: 'View details →' })])
        ])
      ]);
      if (!U.reduce && !U.coarse) {
        a.addEventListener('mousemove', function (e) {
          var r = a.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          a.style.transform = 'perspective(800px) rotateY(' + (x * 5) + 'deg) rotateX(' + (-y * 5) + 'deg) translateY(-3px)';
        });
        a.addEventListener('mouseleave', function () { a.style.transform = ''; });
      }
      return a;
    }
    function render() {
      grid.textContent = '';
      var list = D.projects.filter(function (p) { return current === 'all' || p.status === current; });
      if (!list.length) { grid.appendChild(emptyBox('No projects with this status yet.')); return; }
      var previousGroup;
      list.forEach(function (p) {
        if (p.group !== previousGroup) {
          grid.appendChild(h('h3', { class: 'project-group', text: p.group }));
          previousGroup = p.group;
        }
        var c = card(p);
        grid.appendChild(c);
        requestAnimationFrame(function () { c.classList.add('show'); });
      });
    }
    [['all', 'All'], ['completed', 'Completed'], ['in-development', 'In development'], ['planned', 'Planned']].forEach(function (f) {
      var b = h('button', { class: 'f' + (f[0] === 'all' ? ' on' : ''), type: 'button', 'aria-pressed': f[0] === 'all' ? 'true' : 'false' }, f[1]);
      b.addEventListener('click', function () {
        current = f[0];
        Array.prototype.forEach.call(fbox.children, function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        render();
      });
      fbox.appendChild(b);
    });
    render();
  })();

  /* ================= CASE STUDIES ================= */
  (function cases() {
    var box = $('csList');
    function list(items) { return h('ul', null, items.map(function (i) { return h('li', { text: i }); })); }
    function block(title, content, full) { return h('div', { class: full ? 'full' : null }, [h('h4', { text: title }), content]); }
    D.caseStudies.forEach(function (c) {
      var d = h('details', { class: 'cs reveal' }, [
        h('summary', null, [h('div', null, [h('h3', { text: c.title }), h('p', { text: c.context })]), c.hypothetical ? h('span', { class: 'badge hypo', text: 'Hypothetical' }) : null]),
        h('div', { class: 'cs-body' }, [
          block('Problem identification', h('p', { text: c.problem }), true),
          block('Key questions', list(c.questions)),
          block('Required data', list(c.data)),
          block('Analytical approach', h('p', { text: c.approach })),
          block('Recommended metrics', list(c.metrics)),
          block('Proposed solution', h('p', { text: c.solution })),
          block('Business recommendations', list(c.recommendations))
        ])
      ]);
      box.appendChild(d);
    });
    if (D.plannedCaseStudies && D.plannedCaseStudies.length) {
      $('csPlanned').appendChild(h('p', { class: 'note', text: 'Planned case-study topics:' }));
      $('csPlanned').appendChild(h('div', { class: 'tags', style: 'margin-top:8px' }, D.plannedCaseStudies.map(function (t) { return h('span', { class: 'tag', text: t }); })));
    }
  })();

  /* ================= EXPERIENCE / EDUCATION ================= */
  D.experience.forEach(function (x) {
    var meta = [x.organisation, x.dates, x.location].filter(Boolean).join(' · ');
    var card = h('div', { class: 'card xcard reveal' }, [
      h('h3', { text: x.role }), meta ? h('div', { class: 'xmeta', text: meta }) : null,
      x.summary ? h('p', { text: x.summary }) : null,
      x.highlights && x.highlights.length ? h('ul', null, x.highlights.map(function (t) { return h('li', { text: t }); })) : null,
      x.link ? h('p', { style: 'margin-top:12px' }, U.ext(x.link, 'Visit channel →')) : null
    ]);
    $('expList').appendChild(card);
  });
  D.education.forEach(function (e) {
    var meta = [e.institution, e.year].filter(Boolean).join(' · ');
    $('eduList').appendChild(h('div', { class: 'card xcard reveal' }, [h('h3', { text: e.degree }), meta ? h('div', { class: 'xmeta', text: meta }) : null, e.note ? h('p', { text: e.note }) : null]));
  });

  /* ================= CERTIFICATIONS / SIMULATIONS ================= */
  (function certs() {
    var box = $('certList');
    var real = (D.certifications || []).filter(function (c) { return U.safeUrl(c.credentialUrl); });
    real.forEach(function (c) {
      box.appendChild(h('div', { class: 'card xcard reveal' }, [h('h3', { text: c.name }), h('div', { class: 'xmeta', text: [c.issuer, c.date].filter(Boolean).join(' · ') }), h('p', null, U.ext(c.credentialUrl, 'Verify credential →'))]));
    });
    if (!real.length) {
      var planned = D.plannedCertifications || [];
      box.appendChild(h('div', { class: 'card xcard reveal' }, [
        h('h3', { text: 'No completed certifications yet' }),
        h('p', { text: 'Only completed certifications with a verifiable credential link will appear here.' }),
        planned.length ? h('div', { class: 'tags', style: 'margin-top:12px' }, planned.map(function (t) { return h('span', { class: 'tag', text: 'Planned: ' + t }); })) : null
      ]));
    }
    var sbox = $('simList');
    (D.simulations || []).forEach(function (s) {
      var done = s.status === 'completed' && U.safeUrl(s.credentialUrl);
      sbox.appendChild(h('div', { class: 'card xcard reveal' }, [
        h('div', { style: 'display:flex;justify-content:space-between;gap:10px;align-items:flex-start' }, [h('h3', { text: s.name }), h('span', { class: 'badge ' + (done ? 'completed' : 'planned'), text: done ? 'Completed' : 'Planned' })]),
        h('div', { class: 'xmeta', text: s.provider }),
        done ? h('p', null, U.ext(s.credentialUrl, 'Verify certificate →')) : null
      ]));
    });
  })();

  /* ================= JOURNEY + JOURNAL ================= */
  (function journey() {
    $('journeyNote').textContent = D.journeyNote || '';
    D.journey.forEach(function (j) {
      var st = phaseState(j);
      var tag = st === 'now' ? h('em', { text: 'Now' }) : st === 'done' ? h('em', { text: 'Done' }) : null;
      $('timeline').appendChild(h('div', { class: 'step reveal ' + st }, [
        h('div', { class: 'when', text: j.period }),
        h('b', null, [j.title, tag]),
        h('span', { class: 't', text: j.topics.join(' · ') })
      ]));
    });
    (D.resources || []).forEach(function (r) { $('resources').appendChild(h('li', { text: r })); });

    var box = $('journal');
    var entries = (D.journal || []).slice().sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
    if (!entries.length) { box.appendChild(emptyBox('The journal starts with the first study week in December 2026. Daily and weekly updates will appear here, with links to the code on GitHub and the matching LinkedIn post.')); return; }
    entries.forEach(function (e) {
      var rows = [['Concepts learned', e.concepts], ['Coding exercises', e.exercises], ['Business application', e.businessApplication], ['Project work', e.project], ['Assessment', e.assessment]];
      var dl = h('dl');
      rows.forEach(function (r) { if (r[1]) { dl.appendChild(h('dt', { text: r[0] })); dl.appendChild(h('dd', { text: r[1] })); } });
      var links = [U.ext(e.github, 'GitHub →'), U.ext(e.linkedin, 'LinkedIn post →')].filter(Boolean);
      if (links.length) { dl.appendChild(h('dt', { text: 'Links' })); dl.appendChild(h('dd', { style: 'display:flex;gap:14px;flex-wrap:wrap' }, links)); }
      box.appendChild(h('div', { class: 'card jentry reveal' }, [h('div', { class: 'jd mono', text: e.date ? U.fullDate(e.date) : '' }), h('h3', { text: e.title || 'Update' }), dl]));
    });
  })();

  /* ================= RESUME + CONTACT ================= */
  (function resume() {
    var a = U.ext(L.resume, 'Download Resume (PDF)', 'btn primary');
    var word = U.ext(L.resumeDocx, 'Download Resume (DOCX)', 'btn');
    var downloads = [a, word].filter(Boolean);
    downloads.forEach(function (link) { link.setAttribute('download', ''); });
    if (downloads.length) {
      $('resumeBox').appendChild(h('div', { class: 'btns', style: 'margin-top:0' }, downloads));
    }
    else $('resumeBox').appendChild(emptyBox('My resume will be available here soon. In the meantime, my LinkedIn profile has the latest summary.'));
  })();

  (function contact() {
    $('contactText').textContent = 'Hiring for a Data Scientist or Data Analyst role, or want to collaborate on a data project? ' + P.relocation + '. Based in ' + P.location + '.';
    var box = $('contactBtns');
    var items = [];
    if (L.email) items.push(U.ext('mailto:' + L.email, 'Email me', 'btn primary'));
    items.push(U.ext(L.linkedin, 'Connect on LinkedIn', L.email ? 'btn' : 'btn primary'));
    items.push(U.ext(L.github, 'View GitHub', 'btn'));
    items.push(U.ext(L.youtube, 'YouTube channel', 'btn'));
    items.push(U.ext(L.tableau, 'Tableau Public', 'btn'));
    items.filter(Boolean).forEach(function (n) { box.appendChild(n); });
    $('footMain').textContent = '© ' + today.getFullYear() + ' ' + P.name + ' · ' + P.location;
  })();

  /* ================= GITHUB ================= */
  (function github() {
    var user = D.config.githubUsername;
    var stats = $('ghStats'), heat = $('heat'), repos = $('repos');
    function fail() {
      heat.textContent = '';
      heat.appendChild(h('p', { class: 'muted' }, ['Live GitHub data is not available right now. ', U.ext(L.github, 'Open my GitHub profile →')]));
    }
    function get(url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }

    get('https://api.github.com/users/' + encodeURIComponent(user)).then(function (u) {
      [[u.public_repos, 'Public repositories'], [u.followers, 'Followers']].forEach(function (s) { stats.appendChild(h('div', { class: 'ghstat' }, [h('b', { text: String(s[0]) }), s[1]])); });
    }).catch(function () {});

    get('https://api.github.com/users/' + encodeURIComponent(user) + '/repos?sort=updated&per_page=8').then(function (list) {
      list.filter(function (r) { return !r.fork; }).slice(0, 6).forEach(function (r) {
        repos.appendChild(h('a', { class: 'repo', href: r.html_url, target: '_blank', rel: 'noopener noreferrer' }, [
          h('b', { text: r.name }),
          h('span', { text: r.description || 'No description yet' }),
          h('span', { text: [r.language, 'Updated ' + U.monthYear(r.pushed_at.slice(0, 10))].filter(Boolean).join(' · ') })
        ]));
      });
    }).catch(function () {});

    get('https://github-contributions-api.jogruber.de/v4/' + encodeURIComponent(user) + '?y=last').then(function (data) {
      var days = data.contributions || [];
      if (!days.length) return fail();
      var grid = h('div', { class: 'heat-grid', role: 'img', 'aria-label': 'GitHub contribution graph for the last year' });
      var first = new Date(days[0].date + 'T00:00:00').getDay();
      for (var i = 0; i < first; i++) grid.appendChild(h('div', { class: 'hc', style: 'visibility:hidden' }));
      var total = 0;
      days.forEach(function (d) {
        total += d.count;
        grid.appendChild(h('div', { class: 'hc' + (d.level ? ' l' + d.level : ''), title: d.count + ' contributions on ' + U.fullDate(d.date) }));
      });
      heat.textContent = '';
      heat.appendChild(grid);
      heat.appendChild(h('small', { text: total + ' contributions in the last year · data from GitHub via a public contributions API' }));
    }).catch(fail);
  })();

  /* ================= NAV: active link ================= */
  (function nav() {
    var links = Array.prototype.slice.call(document.querySelectorAll('nav a.l'));
    var map = links.map(function (a) {
      return { a: a, secs: (a.dataset.sections || '').split(' ').map(function (id) { return $(id); }).filter(Boolean) };
    });
    function upd() {
      var y = document.documentElement.scrollTop + 140, cur = null;
      map.forEach(function (m) { m.secs.forEach(function (s) { if (s.offsetTop <= y) cur = m; }); });
      map.forEach(function (m) { m.a.classList.toggle('active', m === cur); });
    }
    window.addEventListener('scroll', upd, { passive: true });
    upd();
  })();

  U.initAll();
  U.reveal();
})();

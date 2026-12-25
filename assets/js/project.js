/* Renders one project detail page: project.html?id=<project id> */
(function () {
  'use strict';
  var D = window.SITE, U = window.UI;
  if (!U) return;
  if (!D) { U.fatal('data/data.js'); return; }
  var h = U.h, $ = U.$, page = $('page');
  var today = new Date();
  $('footMain').textContent = '© ' + today.getFullYear() + ' ' + D.profile.name + ' · ' + D.profile.location;

  var id = new URLSearchParams(window.location.search).get('id');
  var idx = -1;
  D.projects.forEach(function (p, i) { if (p.id === id) idx = i; });

  function setMeta(title, desc) {
    document.title = title + ' | ' + D.profile.name;
    var m = document.querySelector('meta[name="description"]'); if (m) m.setAttribute('content', desc);
    var og = document.querySelector('meta[property="og:title"]'); if (og) og.setAttribute('content', title + ' | ' + D.profile.name);
  }
  var LABEL = { completed: 'Completed', 'in-development': 'In development', planned: 'Planned' };

  if (idx < 0) {
    setMeta('Project not found', 'Project not found.');
    page.appendChild(h('div', { class: 'ph' }, [
      h('a', { class: 'crumb', href: 'index.html#projects', text: '← All projects' }),
      h('h1', { text: 'Project not found' }),
      h('p', { class: 'muted', text: 'This project link is not correct. Please go back to the projects list.' })
    ]));
    U.initAll();
    return;
  }

  var p = D.projects[idx];
  setMeta(p.title, p.summary);
  var canon = document.createElement('link');
  canon.rel = 'canonical'; canon.href = D.config.siteUrl + '/project.html?id=' + encodeURIComponent(p.id);
  document.head.appendChild(canon);

  function list(items) { return h('ul', null, items.map(function (i) { return h('li', { text: i }); })); }
  function tags(items) { return h('div', { class: 'tags' }, items.map(function (t) { return h('span', { class: 'tag', text: t }); })); }
  function has(v) { return Array.isArray(v) ? v.length > 0 : !!v; }

  /* ---------- header ---------- */
  var head = h('div', { class: 'ph' }, [
    h('a', { class: 'crumb', href: 'index.html#projects', text: '← All projects' }),
    h('div', { class: 'eyebrow', text: (p.number ? 'Project ' + p.number + ' · ' : '') + p.category }),
    h('h1', { text: p.title }),
    h('div', { class: 'row' }, [
      h('span', { class: 'badge ' + p.status, text: LABEL[p.status] || p.status }),
      p.version ? h('span', { class: 'badge', text: p.version }) : null,
      p.domains ? h('span', { class: 'tag', text: p.domains }) : null
    ]),
    h('p', { class: 'lead', text: p.summary })
  ]);
  page.appendChild(head);

  /* ---------- link buttons: enabled only when the destination exists ---------- */
  var lk = p.links || {}, btns = h('div', { class: 'btns' });
  [['github', 'GitHub repository'], ['live', 'Live demonstration'], ['docs', p.id === 'grabsupply-ai' ? 'Executive case study' : 'Project documentation']].forEach(function (x, i) {
    var a = U.ext(lk[x[0]], x[1] + ' ↗', 'btn' + (i === 0 ? ' primary' : ''));
    btns.appendChild(a || h('span', { class: 'btn off', 'aria-disabled': 'true', title: 'Not available yet', text: x[1] + ': not available yet' }));
  });
  var interview = U.ext(lk.interview, 'Interview preparation \u2197', 'btn');
  if (interview) btns.appendChild(interview);
  page.appendChild(btns);

  /* ---------- honesty notice ---------- */
  var done = p.status === 'completed';
  page.appendChild(h('div', { class: 'notice' + (done ? ' ok' : '') }, done
    ? [h('strong', { text: 'Completed learning project. ' }), 'Results and limitations below describe only what has actually been built.']
    : [h('strong', { text: (LABEL[p.status] || p.status) + '. ' }),
       p.id === 'energyquant-ai' ? 'Historical results are complete. Operational scheduling remains under review.' : p.implemented.length ? 'Only the items under "Implemented today" exist right now. Everything else on this page is the project plan, not a finished result.'
                            : 'Nothing is implemented yet. Everything on this page is the project plan, not a finished result.']));

  /* ---------- workflow ---------- */
  if (p.showWorkflow) {
    var flow = h('ol', { class: 'flow', 'aria-label': 'Data science workflow status' });
    D.workflowStages.forEach(function (s) {
      var st = (p.workflow && p.workflow[s]) || 'todo';
      flow.appendChild(h('li', { class: st === 'progress' ? 'doing' : st }, [h('i'), s + (st === 'done' ? ' (done)' : st === 'progress' ? ' (in progress)' : '')]));
    });
    page.appendChild(h('div', { class: 'dsec', style: 'border-top:0;padding-top:6px' }, [h('h2', { text: 'Data science workflow' }), flow]));
  }

  /* ---------- implemented vs proposed ---------- */
  page.appendChild(h('div', { class: 'two' }, [
    h('div', { class: 'card imp' }, [h('h3', { text: 'Implemented today' }),
      p.implemented.length ? list(p.implemented) : h('p', { class: 'muted', text: 'Nothing implemented yet.' })]),
    h('div', { class: 'card prop' }, [h('h3', { text: 'Proposed features' }),
      p.proposed.length ? list(p.proposed) : h('p', { class: 'muted', text: 'No further features planned yet.' })])
  ]));

  /* ---------- detail sections (only filled ones are shown) ---------- */
  var SECTIONS = [
    ['Executive summary', 'executiveSummary', 'text'],
    ['Business problem', 'businessProblem', 'text'],
    ['Target users & stakeholders', 'stakeholders', 'list'],
    ['Business objectives', 'objectives', 'list'],
    [done ? 'Success metrics' : 'Planned success metrics', 'successMetrics', 'list'],
    ['Dataset description & source', 'dataset', 'text'],
    ['Data cleaning methodology', 'cleaning', 'text'],
    ['Exploratory data analysis', 'eda', 'text'],
    ['Feature engineering', 'featureEngineering', 'text'],
    [done ? 'Architecture' : 'Planned architecture', 'architecture', 'arch'],
    ['Technology stack', 'techStack', 'tags'],
    ['Model selection & justification', 'modelSelection', 'text'],
    ['Baseline comparison', 'baseline', 'text'],
    ['Evaluation metrics', 'evaluation', 'list'],
    ['Results', 'results', 'text'],
    ['Business impact', 'businessImpact', 'text'],
    ['Limitations', 'limitations', 'list'],
    ['Future improvements', 'futureImprovements', 'list']
  ];
  var missing = [];
  SECTIONS.forEach(function (s) {
    var v = p[s[1]];
    if (!has(v)) { missing.push(s[0]); return; }
    var body;
    if (s[2] === 'text') body = h('p', { text: v });
    else if (s[2] === 'list') body = list(v);
    else if (s[2] === 'tags') body = tags(v);
    else {
      body = h('div', { class: 'arch' + (done ? '' : ' planned') });
      v.forEach(function (n, i) {
        if (i) body.appendChild(h('span', { class: 'arrow', 'aria-hidden': 'true', text: '→' }));
        body.appendChild(h('span', { class: 'node', text: n.label }));
      });
    }
    page.appendChild(h('div', { class: 'dsec' }, [h('h2', { text: s[0] }), body]));
  });

  if (p.relevantTo) {
    page.appendChild(h('div', { class: 'dsec' }, [
      h('h2', { text: 'Domain relevance' }),
      h('p', { text: 'The problem is typical of businesses such as: ' + p.relevantTo + '. These names only describe the domain. No employment, partnership or affiliation is implied.' })
    ]));
  }

  if (missing.length) {
    page.appendChild(h('div', { class: 'dsec' }, [
      h('h2', { text: 'Coming as the project progresses' }),
      h('p', { text: 'These sections will be added only when the work behind them is done:' }),
      h('div', { class: 'todo' }, missing.map(function (m) { return h('span', { class: 'tag', text: m }); }))
    ]));
  }

  /* ---------- previous / next ---------- */
  var pager = h('div', { class: 'pager' });
  function pl(q, label) {
    return h('a', { class: 'btn', href: 'project.html?id=' + encodeURIComponent(q.id) }, label + q.title);
  }
  pager.appendChild(idx > 0 ? pl(D.projects[idx - 1], '← ') : h('span'));
  pager.appendChild(idx < D.projects.length - 1 ? pl(D.projects[idx + 1], '') : h('span'));
  if (idx < D.projects.length - 1) pager.lastChild.textContent = D.projects[idx + 1].title + ' →';
  page.appendChild(pager);

  U.initAll();
  U.reveal();
})();

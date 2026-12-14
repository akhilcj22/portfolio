(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = (t) => t * t * (3 - 2 * t);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ============================================================
     PROJECTS  (edit this list to change the Work section + dialog)
     Screenshots: add files under assets/projects/<id>/ and list them in an
     optional `images: ['assets/projects/<id>/1.png', ...]` field.
     Optional fields: problem, role, images. Shown only when present.
     ============================================================ */
  const ART = {
    'print-match': `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Reference invoice image turning into an ERPNext print format"><defs><linearGradient id="gpm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e3a8a"/><stop offset="1" stop-color="#4f8cff"/></linearGradient></defs><rect width="320" height="200" fill="url(#gpm)"/>
      <g transform="rotate(-6 85 100)"><rect x="40" y="35" width="90" height="125" rx="6" fill="#fff"/><rect x="50" y="46" width="34" height="9" rx="2" fill="#cbd5e1"/><rect x="50" y="66" width="70" height="42" rx="3" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/><path d="M58 100l14-16 10 10 8-8 14 14z" fill="#cbd5e1"/><rect x="50" y="120" width="70" height="5" rx="2" fill="#e2e8f0"/><rect x="50" y="132" width="52" height="5" rx="2" fill="#e2e8f0"/></g>
      <path d="M142 104h34m-10-10l10 10-10 10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M160 62l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#f4b400"/>
      <g transform="rotate(5 235 100)"><rect x="190" y="30" width="95" height="135" rx="6" fill="#fff"/><rect x="198" y="40" width="79" height="16" rx="3" fill="#1e3a8a"/><rect x="198" y="64" width="79" height="5" rx="2" fill="#cbd5e1"/><rect x="198" y="76" width="79" height="5" rx="2" fill="#e2e8f0"/><rect x="198" y="88" width="79" height="5" rx="2" fill="#cbd5e1"/><rect x="198" y="100" width="79" height="5" rx="2" fill="#e2e8f0"/><rect x="226" y="136" width="51" height="14" rx="3" fill="#f4b400"/></g></svg>`,
    'dailydev-tracker': `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Timer dashboard inside a code editor"><defs><linearGradient id="gdd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#334155"/></linearGradient></defs><rect width="320" height="200" fill="url(#gdd)"/>
      <rect x="42" y="26" width="236" height="148" rx="10" fill="#111827" stroke="#475569"/><circle cx="58" cy="40" r="4" fill="#f87171"/><circle cx="72" cy="40" r="4" fill="#fbbf24"/><circle cx="86" cy="40" r="4" fill="#34d399"/>
      <text x="160" y="92" text-anchor="middle" font-family="monospace" font-weight="700" font-size="30" fill="#fff">02:14:36</text>
      <text x="160" y="110" text-anchor="middle" font-family="monospace" font-size="10" fill="#94a3b8">PRINT MATCH · RUNNING</text>
      <rect x="62" y="124" width="120" height="7" rx="3" fill="#3b82f6"/><rect x="62" y="138" width="84" height="7" rx="3" fill="#34d399"/><rect x="62" y="152" width="48" height="7" rx="3" fill="#f4b400"/>
      <rect x="42" y="156" width="236" height="18" rx="0" fill="#2563eb"/><text x="54" y="169" font-family="monospace" font-size="10" fill="#fff">⏱ 02:14:36</text></svg>`,
    'alaas': `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Chat bubbles matching a complaint to a legal section"><defs><linearGradient id="gal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b21b6"/><stop offset="1" stop-color="#0ea5a4"/></linearGradient></defs><rect width="320" height="200" fill="url(#gal)"/>
      <text x="262" y="150" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="150" fill="#fff" opacity=".14">§</text>
      <rect x="34" y="34" width="170" height="46" rx="14" fill="#fff"/><rect x="48" y="48" width="110" height="6" rx="3" fill="#cbd5e1"/><rect x="48" y="62" width="74" height="6" rx="3" fill="#e2e8f0"/>
      <rect x="110" y="94" width="176" height="52" rx="14" fill="#f4b400"/><rect x="124" y="108" width="120" height="6" rx="3" fill="#7c5a00" opacity=".6"/><rect x="124" y="122" width="88" height="6" rx="3" fill="#7c5a00" opacity=".4"/>
      <rect x="34" y="158" width="130" height="22" rx="11" fill="#fff" opacity=".85"/><text x="99" y="173" text-anchor="middle" font-family="monospace" font-size="10" fill="#4c1d95">BNS §303 matched</text></svg>`,
    'voltride': `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Electric scooter with battery indicator"><defs><linearGradient id="gvr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b45309"/><stop offset="1" stop-color="#fbbf24"/></linearGradient></defs><rect width="320" height="200" fill="url(#gvr)"/>
      <rect x="0" y="168" width="320" height="32" fill="#000" opacity=".12"/>
      <circle cx="100" cy="158" r="20" fill="#fff" stroke="#111" stroke-width="5"/><circle cx="222" cy="158" r="20" fill="#fff" stroke="#111" stroke-width="5"/>
      <rect x="104" y="138" width="106" height="10" rx="5" fill="#111"/>
      <path d="M214 142L198 66" stroke="#111" stroke-width="7" stroke-linecap="round"/><path d="M184 64h30" stroke="#111" stroke-width="7" stroke-linecap="round"/>
      <path d="M52 52l-14 24h14l-8 22 26-30H56l10-16z" fill="#fff"/><rect x="236" y="36" width="52" height="22" rx="6" fill="#fff"/><rect x="241" y="41" width="30" height="12" rx="3" fill="#22c55e"/></svg>`,
  };

  const PROJECTS = [
    {
      id: 'print-match', featured: true, bg: 'linear-gradient(135deg,#1e3a8a,#4f8cff)',
      title: 'Print Match', kicker: 'Frappe / ERPNext app · AI',
      blurb: 'Upload a picture of your invoice. Get a ready-to-use ERPNext Print Format.',
      problem: 'Custom print formats normally need a developer to hand-write Jinja, HTML and CSS for every document layout a client wants.',
      role: 'Self-initiated side project.',
      desc: 'A Frappe / ERPNext app that generates Print Formats from a reference image, with no developer needed. A client picks any DocType, uploads an image, PDF or DOCX of their existing paperwork, and a vision AI model writes the matching Jinja, HTML and CSS using only that DocType\'s real fields. They preview it, give feedback in plain words ("make the logo smaller"), regenerate, and approve. The real Print Format record is then created automatically.',
      features: [
        'Works with any DocType, not a fixed list',
        'Accepts image, PDF or DOCX references',
        'Feedback loop with a full audit trail of every attempt',
        'Plug in OpenAI, Claude or free OpenRouter models from one settings page',
      ],
      stack: ['Python', 'Frappe', 'ERPNext', 'Jinja', 'HTML / CSS', 'JavaScript', 'Vision AI API'],
      link: null, note: 'Private repository, happy to walk through it on a call.',
    },
    {
      id: 'dailydev-tracker', featured: true, bg: 'linear-gradient(135deg,#0f172a,#334155)',
      title: 'DailyDev Tracker', kicker: 'VS Code extension',
      blurb: 'Track tasks and project time without leaving the editor, then export a timesheet.',
      problem: 'Logging project-wise working time usually means switching to another tool, and client work needs that data kept private.',
      role: 'Self-initiated side project.',
      desc: 'A VS Code extension for tracking daily tasks and project-wise working time. Start, pause and switch tasks from the status bar, review a live dashboard of any day\'s work, and copy or export a ready-to-send timesheet. It is built for real client data: everything stays local, encrypted at rest, and the extension makes no network calls.',
      features: [
        'Start / pause / resume / switch timer with a status-bar menu',
        'Dashboard with project totals, inline edits and past-day review',
        'Copy summary or export CSV as a timesheet',
        'Daily reminder and crash recovery',
        'AES-256-GCM encryption, key in the OS credential store, lint rule that bans network imports',
      ],
      stack: ['TypeScript', 'VS Code Extension API', 'SQLite', 'esbuild', 'ESLint', 'AES-256-GCM'],
      link: 'https://github.com/akhilcj22/dailydev-tracker',
      images: ['assets/projects/dailydev-tracker/1.webp', 'assets/projects/dailydev-tracker/2.webp'],
    },
    {
      id: 'alaas', featured: false, bg: 'linear-gradient(135deg,#5b21b6,#0ea5a4)',
      title: 'Legal Assistance System', kicker: 'AI · Flask · Final-year project',
      blurb: 'Turns legal complaints into summarised, section-matched cases.',
      problem: 'Complaints arrive as free-form emails and messages, and must be filtered, summarised and matched to the right legal sections before reaching authorities.',
      role: 'Team project, built as a final-year project.',
      desc: 'ALAAS takes legal complaints from email or a mobile app, filters spam, summarises them with NLP, matches the relevant Bharatiya Nyaya Sanhita sections through semantic search, and forwards verified complaints to authorities. It also includes a virtual legal assistant, evidence upload and status tracking. Built with a team as a final-year project at Vimal Jyothi Engineering College.',
      features: [
        'Complaint intake from email (Gmail API) and a Flutter app',
        'Semantic search over BNS sections with embeddings and FAISS',
        'Role-based logins for users, authorities and admins',
        'Chatbot for instant legal guidance',
      ],
      stack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'Sentence Transformers', 'FAISS', 'LangChain', 'Groq LLaMA 3', 'Flutter', 'Gmail API'],
      link: 'https://github.com/akhilcj22/automated-legal-assistance-and-advisory-system',
    },
    {
      id: 'voltride', featured: false, bg: 'linear-gradient(135deg,#b45309,#fbbf24)',
      title: 'VoltRide', kicker: 'Django · Full stack',
      blurb: 'An electric scooter rental platform in the style of Lime or Bird.',
      problem: 'Simulates real-world scooter sharing end to end: availability, rides, pricing and fleet administration in a single app.',
      desc: 'A full-stack Django web app that simulates real-world scooter sharing. Riders browse available scooters with battery levels, start and end rides, and see their cost and history. Admins manage the fleet, upload scooter images and watch system stats on a dashboard.',
      features: [
        'User registration, login and ride history',
        'Live availability, battery tracking and one active ride per user',
        'Automatic pricing at ₹30 per minute',
        'Admin dashboard for fleet and user management',
      ],
      stack: ['Python', 'Django 5', 'Bootstrap 5', 'SQLite', 'HTML / CSS', 'Pillow'],
      link: 'https://github.com/akhilcj22/VoltRide---Electric-Scooter-Rental-System',
      images: ['assets/projects/voltride/1.webp', 'assets/projects/voltride/2.webp', 'assets/projects/voltride/3.webp'],
    },
  ];

  const art = (id, suffix = '') => suffix
    ? ART[id].replace(/id="(\w+)"/g, `id="$1${suffix}"`).replace(/url\(#(\w+)\)/g, `url(#$1${suffix})`)
    : ART[id];
  const cover = (p) => p.images && p.images.length
    ? `<img src="${esc(p.images[0])}" alt="${esc(p.title)} screenshot" loading="lazy" decoding="async">`
    : art(p.id);
  const tags = (arr, max) => arr.slice(0, max || arr.length).map((t) => `<li>${esc(t)}</li>`).join('');

  /* ---------- project showcase ---------- */
  function renderProjects() {
    const featured = $('#cases-featured'), rest = $('#cards-rest');
    PROJECTS.forEach((p, n) => {
      const el = document.createElement('article');
      const action = p.link
        ? `<a class="btn btn-ghost" href="${esc(p.link)}" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`
        : `<p class="note mono">${esc(p.note || '')}</p>`;
      if (p.featured) {
        el.className = 'case';
        el.setAttribute('data-reveal', '');
        el.innerHTML = `<div class="case-shot shot" data-open="${p.id}"><span class="badge mono">★ Featured</span>${cover(p)}</div>
          <div class="case-body">
            <p class="case-k mono">${String(n + 1).padStart(2, '0')} · ${esc(p.kicker)}</p>
            <h3>${esc(p.title)}</h3>
            <p class="case-blurb">${esc(p.blurb)}</p>
            <dl class="case-facts">
              ${p.problem ? `<div><dt class="mono">Problem</dt><dd>${esc(p.problem)}</dd></div>` : ''}
              ${p.role ? `<div><dt class="mono">Role</dt><dd>${esc(p.role)}</dd></div>` : ''}
            </dl>
            <ul class="tags">${tags(p.stack, 5)}</ul>
            <div class="case-actions"><button class="btn btn-primary" type="button" data-open="${p.id}">Read case study <span class="arr" aria-hidden="true">→</span></button>${action}</div>
          </div>`;
        featured.appendChild(el);
      } else {
        el.className = 'card';
        el.setAttribute('data-reveal', '');
        el.innerHTML = `<div class="shot" data-open="${p.id}">${cover(p)}</div>
          <div class="card-body">
            <p class="card-k mono">${esc(p.kicker)}</p>
            <h3>${esc(p.title)}</h3>
            <p class="card-blurb">${esc(p.blurb)}</p>
            <ul class="tags">${tags(p.stack, 4)}</ul>
            <button class="card-link mono" type="button" data-open="${p.id}">Open details <span class="arr" aria-hidden="true">→</span></button>
          </div>`;
        rest.appendChild(el);
      }
    });
  }

  /* ---------- project dialog ---------- */
  const modal = $('#modal');
  let lastFocus = null, slides = [], slideIdx = 0, current = null;

  function showSlide(i) {
    slideIdx = (i + slides.length) % slides.length;
    const s = slides[slideIdx], stage = $('#m-stage');
    stage.style.background = s.type === 'img' ? '#080d1f' : current.bg;
    stage.innerHTML = s.type === 'img'
      ? `<img src="${esc(s.src)}" alt="${esc(current.title)} screenshot ${slideIdx + 1}">`
      : art(current.id, '-m').replace('xMidYMid slice', 'xMidYMid meet');
    $('#m-nav').innerHTML = slides.length > 1
      ? `<button type="button" data-dir="-1" aria-label="Previous image">‹</button>` +
        slides.map((_, n) => `<i class="${n === slideIdx ? 'on' : ''}"></i>`).join('') +
        `<button type="button" data-dir="1" aria-label="Next image">›</button>`
      : '';
  }

  function openProject(id, trigger) {
    current = PROJECTS.find((p) => p.id === id);
    if (!current) return;
    lastFocus = trigger;
    $('#m-kicker').textContent = current.kicker + (current.featured ? ' · Featured' : '');
    $('#m-title').textContent = current.title;
    $('#m-desc').textContent = current.desc;
    $('#m-problem').textContent = current.problem || current.blurb;
    $('#m-feat').innerHTML = current.features.map((f) => `<li>${esc(f)}</li>`).join('');
    $('#m-role').innerHTML = current.role ? `<p class="m-role"><span class="mono" style="color:var(--faint)">Role · </span>${esc(current.role)}</p>` : '';
    $('#m-stack').innerHTML = tags(current.stack);
    $('#m-link').innerHTML = current.link
      ? `<a class="m-btn" href="${esc(current.link)}" target="_blank" rel="noopener">View code on GitHub <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`
      : `<p class="m-note mono">${esc(current.note || '')}</p>`;
    slides = [{ type: 'art' }]; showSlide(0);
    modal.hidden = false;
    root.classList.add('modal-open');
    requestAnimationFrame(() => modal.classList.add('open'));
    $('.m-close', modal).focus();
    $('.modal-card', modal).scrollTop = 0;
    if (current.images && current.images.length) { slides = current.images.map((src) => ({ type: 'img', src })); showSlide(0); }
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.classList.remove('open');
    root.classList.remove('modal-open');
    setTimeout(() => { modal.hidden = true; }, reduce ? 0 : 220);
    if (lastFocus && lastFocus.isConnected) lastFocus.focus();
  }
  modal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) return closeModal();
    const d = e.target.closest('[data-dir]');
    if (d) showSlide(slideIdx + Number(d.dataset.dir));
  });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-open]');
    if (t && !modal.contains(t)) openProject(t.dataset.open, t.tagName === 'BUTTON' ? t : (t.closest('article')?.querySelector('button[data-open]') || t));
  });
  addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    else if (slides.length > 1 && e.key === 'ArrowRight') showSlide(slideIdx + 1);
    else if (slides.length > 1 && e.key === 'ArrowLeft') showSlide(slideIdx - 1);
    else if (e.key === 'Tab') { // keep focus inside the dialog
      const f = $$('button,a[href]', modal).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ============================================================
     CHARACTER + ENVIRONMENT
     One figure walks the page. Each section has a "stop" (where he
     stands, how big, how he leans). Between sections he travels with
     easing; while you scroll he bobs and leans into the motion.
     Layout is measured once (not during scroll); the per-frame work is
     a few transforms and opacity values only.
     ============================================================ */
  const flyer = $('#flyer'), say = $('#say'), sayT = $('#say-t'), sayS = $('#say-s'), stage = $('#stage');
  const sky = $('#sky'), progress = $('#progress'), tlLine = $('#tl-line'), timeline = $('#timeline');
  const clouds = $$('.cloud', sky);
  const IDS = ['top', 'about', 'skills', 'work', 'experience', 'education', 'contact'];
  const sections = IDS.map((id) => document.getElementById(id));
  const navLinks = $$('#nav-links a');
  const navInd = $('#nav-ind');

  let compact = false, tops = [], stops = [], maxScroll = 1, tlTop = 0, tlH = 1, H0 = 400;
  const cur = { x: 0, y: 0, s: 1, r: 0 };
  let started = false;

  function measure() {
    const vw = innerWidth, vh = innerHeight, y0 = scrollY;
    compact = vw <= 900;
    tops = sections.map((s) => s.getBoundingClientRect().top + y0);
    maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

    const sr = stage.getBoundingClientRect();
    H0 = sr.height || vh * .6;
    flyer.style.setProperty('--fh', H0 + 'px');
    const w0 = H0 * 463 / 1300;
    const hero = { x: sr.left + sr.width / 2, y: sr.bottom + y0, s: 1, r: 0 };

    const pad = clamp(vw * .06, 20, 112), lane = clamp(vw * .25, 250, 420);
    const right = vw - pad - lane / 2, left = pad + lane / 2;
    const sLane = compact ? Math.min(.6, (vh * .22) / H0) : Math.min(.82, (lane * .8) / w0);
    const base = compact ? vh * 1.005 : vh * .985;
    const peekX = vw - w0 * sLane * .17;

    const gEl = $('#contact .ground');
    const groundDoc = tops[6] + sections[6].offsetHeight - (parseFloat(getComputedStyle(gEl).bottom) || 0);
    const contactY = groundDoc - maxScroll;
    const sContact = compact ? Math.min(.7, (vh * .24) / H0) : Math.min(1, (lane * .85) / w0);

    stops = [
      hero,
      { x: compact ? vw * .86 : right, y: base, s: sLane, r: -2 },
      { x: compact ? vw * .14 : left, y: base, s: sLane, r: 2 },
      { x: peekX, y: base, s: sLane, r: -7 },
      { x: compact ? vw * .14 : left, y: base, s: sLane, r: -2 },
      { x: compact ? vw * .86 : right, y: base, s: sLane, r: 2 },
      { x: compact ? vw * .8 : right, y: contactY, s: sContact, r: 0 },
    ];
    const tr = timeline.getBoundingClientRect();
    tlTop = tr.top + y0; tlH = tr.height || 1;
    placeIndicator();
    bw = say.offsetWidth || bw;
  }

  function target(y, vh) {
    const c = y + vh * .5, w = vh * .35;
    const t = { ...stops[0] };
    for (let j = 1; j < stops.length; j++) {
      const e = ease(clamp((c - (tops[j] - w)) / (2 * w), 0, 1));
      if (e <= 0) break;
      for (const k of ['x', 'y', 's', 'r']) t[k] += e * (stops[j][k] - stops[j - 1][k]);
    }
    return t;
  }

  let sayOn = false, lastNight = -1, lastCloudY = -99, lastProg = -1, lastTl = -1, bw = 200, lastY = scrollY, vel = 0, lastT = performance.now(), active = -1, running = false, sayTimer = 0, typeTimer = 0;

  function setActive(i) {
    active = i;
    const id = IDS[i];
    navLinks.forEach((a) => {
      const on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
    placeIndicator();
    setSay(sections[i].dataset.say || '', i);
  }
  function placeIndicator() {
    const a = navLinks.find((l) => l.classList.contains('active'));
    if (!a || getComputedStyle(navInd.parentNode).display === 'none') { navInd.style.opacity = 0; return; }
    navInd.style.opacity = 1;
    navInd.style.width = a.offsetWidth + 'px';
    navInd.style.transform = `translateX(${a.parentNode.offsetLeft}px)`;
  }
  function setSay(text, i) {
    clearTimeout(sayTimer); clearInterval(typeTimer);
    if (!text || !started || (compact && i === 0)) { say.classList.remove('on'); sayOn = false; return; }
    sayS.textContent = text; sayT.textContent = text; bw = say.offsetWidth;
    say.classList.add('on'); sayOn = true; kick();
    if (reduce) { return; }
    let n = 0; sayT.textContent = '';
    typeTimer = setInterval(() => { sayT.textContent = text.slice(0, ++n); if (n >= text.length) clearInterval(typeTimer); }, 22);
    if (i !== 0) sayTimer = setTimeout(() => { say.classList.remove('on'); sayOn = false; }, compact ? 2600 : 5200);
  }

  function frame(now) {
    const y = scrollY, vh = innerHeight, vw = innerWidth;
    const dt = Math.min(64, now - lastT) || 16; lastT = now;
    vel += ((y - lastY) / dt * 16 - vel) * .2; lastY = y;

    // which chapter is at the middle of the screen
    const c = y + vh * .5;
    let idx = 0; for (let n = 0; n < tops.length; n++) if (c >= tops[n]) idx = n;
    if (idx !== active) setActive(idx);

    // damped follow of the stop-to-stop target
    const t = target(y, vh);
    const k = reduce || !started ? 1 : 1 - Math.exp(-dt / 95);
    let moving = 0;
    for (const key of ['x', 'y', 's', 'r']) { const d = t[key] - cur[key]; cur[key] += d * k; moving = Math.max(moving, Math.abs(d) * (key === 's' ? 200 : 1)); }
    if (!started) started = true;

    const amp = reduce ? 0 : Math.min(1, Math.abs(vel) / 18);
    const bob = -Math.abs(Math.sin(y / 70)) * 7 * amp;
    const lean = reduce ? 0 : clamp(vel * .14, -4, 4);
    flyer.style.transform = `translate3d(${cur.x}px,${cur.y + bob}px,0) rotate(${cur.r + lean}deg) scale(${cur.s}) translate(-50%,-100%)`;

    // speech bubble sits above his head, on the side facing the page (only while visible)
    if (sayOn) {
      const headY = cur.y + bob - H0 * cur.s * .99 - 14;
      const side = cur.x > vw / 2 ? 'l' : 'r';
      let bx = side === 'l' ? cur.x + 28 - bw : cur.x - 28;
      bx = clamp(bx, 10, vw - bw - 10);
      say.style.setProperty('--tx', clamp(cur.x - bx, 18, bw - 18) + 'px');
      say.style.transform = `translate3d(${bx}px,${Math.max(78, headY)}px,0) translateY(-100%)`;
    }

    // environment: blue hour → night, clouds drift, journey progress
    // (style writes are skipped when the value hasn't visibly changed)
    const night = Math.round(ease(clamp((y / maxScroll) * 1.2, 0, 1)) * 200) / 200;
    if (night !== lastNight) {
      lastNight = night;
      sky.style.setProperty('--night', night);
      flyer.style.setProperty('--warm', 1 - night);
      flyer.style.setProperty('--cool', night);
    }
    if (Math.abs(y - lastCloudY) > 1) {
      lastCloudY = y;
      for (let n = 0; n < clouds.length; n++) clouds[n].style.transform = `translate3d(0,${(-y * (.05 + n * .035)).toFixed(1)}px,0)`;
    }
    const prog = Math.round(clamp(y / maxScroll, 0, 1) * 1000) / 1000;
    if (prog !== lastProg) { lastProg = prog; progress.style.transform = `scaleX(${prog})`; }
    const tl = Math.round(clamp((y + vh * .65 - tlTop) / tlH, 0, 1) * 500) / 500;
    if (tl !== lastTl) { lastTl = tl; tlLine.style.setProperty('--tl', tl); }

    if (moving > .05 || Math.abs(vel) > .4) requestAnimationFrame(frame); else running = false;
  }
  const kick = () => { if (!running) { running = true; lastT = performance.now(); requestAnimationFrame(frame); } };
  addEventListener('scroll', kick, { passive: true });
  let rz = 0;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { measure(); started = false; kick(); }, 120); });

  // if the character image is ever missing, fail quietly instead of showing a broken icon
  $('#flyer-img').addEventListener('error', () => { flyer.style.display = 'none'; say.style.display = 'none'; });

  /* ============================================================
     NAVIGATION: mobile menu
     ============================================================ */
  const toggle = $('#nav-toggle'), menu = $('#menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
    if (open && typeof setPal === 'function') setPal(false);
  }
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); } });
  document.addEventListener('click', (e) => { if (!menu.hidden && !e.target.closest('.site-header')) setMenu(false); });
  matchMedia('(min-width:901px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ============================================================
     THEME + COLOUR PALETTE (saved in localStorage, applied before first paint by an inline script in <head>)
     ============================================================ */
  const PALETTES = [['amber', 'Amber', '#f4b400'], ['mint', 'Mint', '#2dd4a7'], ['violet', 'Violet', '#a78bfa'], ['coral', 'Coral', '#ff7a7a'], ['sky', 'Sky', '#38bdf8']];
  const themeBtn = $('#theme-btn'), palBtn = $('#pal-btn'), pal = $('#pal'), palList = $('#pal-list');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  function syncThemeUI() {
    const light = root.dataset.theme === 'light';
    themeBtn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    palList.querySelectorAll('.pal-opt').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === root.dataset.palette));
    if (themeMeta) themeMeta.content = light ? '#eef3fb' : '#070b17';
  }
  // cross-fade the whole page when the browser supports it, otherwise just swap
  const withTransition = (fn) => (document.startViewTransition && !reduce ? document.startViewTransition(fn) : fn());
  palList.innerHTML = PALETTES.map(([id, name, c]) => `<button class="pal-opt" type="button" data-id="${id}" aria-pressed="false"><span class="pal-sw" style="--c:${c}"></span>${name}</button>`).join('');
  themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    withTransition(() => { root.dataset.theme = next; syncThemeUI(); });
    save('akhil-theme-v2', next);
  });
  palList.addEventListener('click', (e) => {
    const b = e.target.closest('.pal-opt'); if (!b) return;
    withTransition(() => { root.dataset.palette = b.dataset.id; syncThemeUI(); });
    save('akhil-palette-v2', b.dataset.id);
  });
  function setPal(open) {
    palBtn.setAttribute('aria-expanded', open);
    pal.hidden = !open;
    if (open) setMenu(false);
  }
  palBtn.addEventListener('click', () => setPal(pal.hidden));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pal.hidden) { setPal(false); palBtn.focus(); } });
  document.addEventListener('click', (e) => { if (!pal.hidden && !e.target.closest('.site-header')) setPal(false); });
  syncThemeUI();

  /* ============================================================
     SCROLL REVEALS
     ============================================================ */
  function initReveals() {
    const els = $$('[data-reveal]');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));
  }

  /* ============================================================
     CONTACT: copy email + local time
     ============================================================ */
  const copyBtn = $('#copy-mail');
  const copyStatus = document.createElement('span');
  copyStatus.className = 'sr-only'; copyStatus.setAttribute('role', 'status');
  copyBtn.after(copyStatus);
  copyBtn.addEventListener('click', async () => {
    const mail = 'akhilcj2226@gmail.com';
    try { await navigator.clipboard.writeText(mail); }
    catch {
      const ta = Object.assign(document.createElement('textarea'), { value: mail });
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch {} ta.remove();
    }
    copyBtn.textContent = 'Copied ✓'; copyStatus.textContent = 'Email address copied';
    setTimeout(() => { copyBtn.textContent = 'Copy email'; copyStatus.textContent = ''; }, 2200);
  });
  const clock = $('#clock');
  const tickClock = () => { clock.textContent = 'Kerala, India · ' + new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }) + ' IST'; };

  /* ============================================================
     LOADING SCREEN
     Wait for the page load event and the most important first-paint
     assets. The bar completes only when those checks have finished;
     it no longer displays a simulated percentage.
     ============================================================ */
  const loader = $('#loader'), lbar = $('#lbar'), lstatus = $('#lstatus');
  const loaderStartedAt = performance.now();
  const flyerImage = $('#flyer-img');
  const imageReady = flyerImage && typeof flyerImage.decode === 'function'
    ? flyerImage.decode().catch(() => {})
    : Promise.resolve();
  let finished = false;

  function finishLoader() {
    if (finished) return; finished = true;
    measure(); started = false; kick();
    loader.classList.add('done');
    root.classList.remove('loading');
    root.classList.add('intro');
    setTimeout(() => { setSay(sections[active < 0 ? 0 : active].dataset.say, active < 0 ? 0 : active); }, reduce ? 0 : 900);
    setTimeout(() => loader.remove(), 1000);
    setTimeout(() => root.classList.remove('intro'), 2600);
  }

  async function startLoader() {
    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    const pageLoad = document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise(resolve => addEventListener('load', resolve, { once: true }));

    // Never let a slow or blocked third-party request keep the intro visible.
    await Promise.race([pageLoad, wait(1200)]);

    const fontsReady = document.fonts?.ready || Promise.resolve();
    await Promise.race([
      Promise.all([
        Promise.resolve(fontsReady).catch(() => {}),
        imageReady,
      ]),
      wait(1400),
    ]);

    const minimumVisibleTime = reduce ? 120 : 450;
    const elapsed = performance.now() - loaderStartedAt;
    if (elapsed < minimumVisibleTime) await wait(minimumVisibleTime - elapsed);

    if (lbar) lbar.style.transform = 'scaleX(1)';
    if (loader) loader.style.setProperty('--p', '100%');
    if (lstatus) lstatus.textContent = 'Ready.';
    await wait(reduce ? 0 : 160);
    finishLoader();
  }

  /* ---------- init ---------- */
  renderProjects();
  initReveals();
  measure(); kick();
  startLoader();
  tickClock(); setInterval(tickClock, 30000);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); kick(); });
  if ('ResizeObserver' in window) new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(() => { measure(); kick(); }, 150); }).observe(document.body);
})();
